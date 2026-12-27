import { NextResponse } from 'next/server';
import { PART_BYTES, partUrl } from '@/lib/storage';
import { open } from '@/lib/upload-token';

/** Gives the browser a one-hour link to upload one part of its own PDF. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const ticket = open(body?.token);
  if (!ticket) return NextResponse.json({ error: 'This upload has expired.' }, { status: 403 });

  const count = Math.ceil(ticket.size / PART_BYTES);
  const part = body.part;
  if (!Number.isInteger(part) || part < 1 || part > count) {
    return NextResponse.json({ error: 'Unknown part.' }, { status: 400 });
  }
  const bytes = part === count ? ticket.size - PART_BYTES * (count - 1) : PART_BYTES;
  return NextResponse.json({ url: await partUrl(ticket.key, ticket.uploadId, part, bytes) });
}
