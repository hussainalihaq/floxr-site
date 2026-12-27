import nodemailer from 'nodemailer';
import { EMAIL } from './site';

/** Sends to our own inbox only. Visitors never get mail from here, so it can't be used to spam. */
export async function mailInbox({ subject, text, replyTo }: { subject: string; text: string; replyTo: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) throw new Error('SMTP_USER and SMTP_PASS are not set');
  const port = Number(SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.zoho.com',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });
  await transport.sendMail({
    from: { name: 'Floxr website', address: SMTP_USER },
    to: process.env.REQUEST_INBOX || EMAIL,
    replyTo,
    subject: subject.replace(/\s+/g, ' ').slice(0, 200),
    text,
  });
}
