import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { downloadUrl } from '@/lib/storage';
import { isAdminAuthed } from '../../actions';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminAuthed())) return NextResponse.redirect(new URL('/admin', request.url));
  const row = await prisma.sampleRequest.findUnique({ where: { id: (await params).id } });
  if (!row?.fileKey || row.fileStatus !== 'stored') return new NextResponse('No file for this request.', { status: 404 });
  const res = NextResponse.redirect(await downloadUrl(row.fileKey, row.fileName ?? 'project-book.pdf'));
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
