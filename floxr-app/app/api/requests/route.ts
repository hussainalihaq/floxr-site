import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { mailInbox } from '@/lib/mail';
import { prisma } from '@/lib/prisma';
import { MAX_FILE_BYTES } from '@/lib/site';
import { PART_BYTES, startUpload, uploadsReady } from '@/lib/storage';
import { hashIp, seal } from '@/lib/upload-token';

export const maxDuration = 60;

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const MAX_PER_HOUR = 8;
const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

async function passesTurnstile(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Not set up: the hidden field and hourly limit still apply.
  if (typeof token !== 'string' || !token) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(8000),
    });
    return ((await res.json()) as { success: boolean }).success;
  } catch (error) {
    console.error('[request] Turnstile unreachable, letting the request through', error);
    return true;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== 'object') throw new Error();
  } catch {
    return fail(400, 'We couldn’t read that request. Please try again.');
  }

  const text = (key: string, max: number) =>
    typeof body[key] === 'string' ? (body[key] as string).trim().slice(0, max) : '';

  // Hidden field: people never see it, bots fill it in. Pretend it worked.
  if (text('website', 100)) return NextResponse.json({ ok: true });

  const name = text('name', 200);
  const email = text('email', 320).toLowerCase();
  const projectName = text('projectName', 300);
  const company = text('company', 200) || null;
  const projectLink = text('projectLink', 2000) || null;
  const message = text('message', 5000) || null;
  if (!name || !projectName || !EMAIL_RE.test(email)) {
    return fail(400, 'Please add your name, a valid email and the project name.');
  }

  const file = body.file as { name?: unknown; size?: unknown } | undefined;
  const fileSize = typeof file?.size === 'number' && Number.isInteger(file.size) ? file.size : 0;
  const fileName = typeof file?.name === 'string' ? file.name.slice(-200) : '';
  if (file) {
    if (!uploadsReady()) return fail(503, 'PDF uploads aren’t available right now. Remove the PDF and add a link instead.');
    if (!/\.pdf$/i.test(fileName) || fileSize < 1) return fail(400, 'Please choose a PDF file.');
    if (fileSize > MAX_FILE_BYTES) return fail(400, 'That PDF is over 500 MB. Please send a link instead.');
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (!(await passesTurnstile(body.turnstile, ip))) {
    return fail(403, 'The spam check didn’t finish. Please wait a moment and try again.');
  }

  const id = randomUUID();
  const ipHash = hashIp(ip);
  const key = file ? `requests/${id}.pdf` : null;

  let saved = false;
  let savedElsewhere = false;
  try {
    const recent = await prisma.sampleRequest.count({
      where: { ipHash, createdAt: { gt: new Date(Date.now() - 3_600_000) } },
    });
    if (recent >= MAX_PER_HOUR) return fail(429, 'We’ve had several requests from you already. Please email us instead.');
    await prisma.sampleRequest.create({
      data: {
        id, name, company, email, projectName, projectLink, message, ipHash,
        fileKey: key,
        fileName: file ? fileName : null,
        fileSize: file ? BigInt(fileSize) : null,
        fileStatus: file ? 'uploading' : 'none',
      },
    });
    saved = true;
  } catch (error) {
    console.error('[request] could not save to SampleRequest, trying ContactSubmission', { id, error });
    // That older table already exists, so requests are kept before setup is finished.
    try {
      await prisma.contactSubmission.create({
        data: {
          name, email,
          scope: [`Sample request: ${projectName}`, company && `Company: ${company}`, projectLink && `Link: ${projectLink}`,
            file && `PDF: ${fileName}`, message].filter(Boolean).join('\n'),
        },
      });
      savedElsewhere = true;
    } catch (fallbackError) {
      console.error('[request] could not save to ContactSubmission either', { id, error: fallbackError });
    }
  }

  // Email now, before any upload, so a dropped upload never loses the request.
  let emailed = false;
  try {
    await mailInbox({
      subject: `Sample request: ${projectName}`,
      replyTo: email,
      text: [
        `Name: ${name}`,
        `Company: ${company ?? '-'}`,
        `Email: ${email}`,
        `Project: ${projectName}`,
        `Project book link: ${projectLink ?? '-'}`,
        `PDF: ${file ? `${fileName} (upload started; a second email follows when it arrives)` : '-'}`,
        '',
        message ?? '(no message)',
        '',
        saved ? `Saved as ${id}` : savedElsewhere ? 'Saved under Contact Submissions' : 'WARNING: not saved to the database. Keep this email.',
      ].join('\n'),
    });
    emailed = true;
    if (saved) await prisma.sampleRequest.update({ where: { id }, data: { emailedAt: new Date() } });
  } catch (error) {
    console.error('[request] email step failed', { id, emailed, error });
  }

  if (!saved && !savedElsewhere && !emailed) return fail(503, 'We couldn’t receive your request. Please email it to us instead.');
  if (!file || !key) return NextResponse.json({ ok: true });

  try {
    const uploadId = await startUpload(key);
    const token = seal({
      id, key, uploadId, size: fileSize, fileName, projectName, email,
      exp: Date.now() + 24 * 3_600_000,
    });
    return NextResponse.json({ ok: true, upload: { token, partBytes: PART_BYTES } });
  } catch (error) {
    console.error('[request] could not start the upload', { id, error });
    return NextResponse.json({ ok: true, uploadFailed: true });
  }
}
