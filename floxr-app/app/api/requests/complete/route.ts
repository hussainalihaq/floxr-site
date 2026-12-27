import { NextResponse } from 'next/server';
import { mailInbox } from '@/lib/mail';
import { prisma } from '@/lib/prisma';
import { finishUpload, type FinishResult } from '@/lib/storage';
import { open } from '@/lib/upload-token';

export const maxDuration = 60;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const ticket = open(body?.token);
  if (!ticket) return NextResponse.json({ error: 'This upload has expired.' }, { status: 403 });
  const { id, key, uploadId, size, fileName, projectName, email } = ticket;

  let result: FinishResult;
  try {
    result = await finishUpload(key, uploadId, size);
  } catch (error) {
    console.error('[request] could not finish the upload', { id, error });
    return NextResponse.json({ error: 'The PDF didn’t finish uploading.' }, { status: 502 });
  }
  if (result === 'incomplete') {
    return NextResponse.json({ error: 'Part of the PDF is missing.' }, { status: 409 });
  }

  const stored = result === 'stored';
  try {
    await prisma.sampleRequest.update({ where: { id }, data: { fileStatus: stored ? 'stored' : 'none' } });
  } catch (error) {
    console.error('[request] could not update the file status', { id, key, error });
  }
  if (!stored) {
    return NextResponse.json({ error: 'That file isn’t a readable PDF.', notPdf: true }, { status: 422 });
  }

  try {
    await mailInbox({
      subject: `Sample request: ${projectName} (PDF received)`,
      replyTo: email,
      text: [
        `${fileName} (${(size / 1_048_576).toFixed(1)} MB) has arrived for ${projectName}.`,
        '',
        `Download (admin sign-in needed): ${new URL(`/admin/files/${id}`, request.url)}`,
      ].join('\n'),
    });
  } catch (error) {
    // The file is stored and the first email has gone out, so this isn't the visitor's problem.
    console.error('[request] "PDF received" email failed', { id, error });
  }
  return NextResponse.json({ ok: true });
}
