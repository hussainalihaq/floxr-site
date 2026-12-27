import { createHmac, timingSafeEqual } from 'node:crypto';

/** What a browser is allowed to upload. Signed, so it can't be changed. */
export type UploadTicket = {
  id: string;
  key: string;
  uploadId: string;
  size: number;
  fileName: string;
  projectName: string;
  email: string;
  exp: number;
};

const sign = (body: string) => createHmac('sha256', process.env.FORM_SECRET!).update(body).digest('base64url');

export function seal(ticket: UploadTicket): string {
  const body = Buffer.from(JSON.stringify(ticket)).toString('base64url');
  return `${body}.${sign(body)}`;
}

export function open(token: unknown): UploadTicket | null {
  if (typeof token !== 'string' || !process.env.FORM_SECRET) return null;
  const [body, mac] = token.split('.');
  if (!body || !mac) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  const ticket = JSON.parse(Buffer.from(body, 'base64url').toString()) as UploadTicket;
  return ticket.exp > Date.now() ? ticket : null;
}

export const hashIp = (ip: string) =>
  createHmac('sha256', process.env.FORM_SECRET || 'floxr').update(ip).digest('hex').slice(0, 32);
