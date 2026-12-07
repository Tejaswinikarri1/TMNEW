import "server-only";
import nodemailer from "nodemailer";

export type MailInput = { to: string; replyTo?: string; subject: string; text: string; html?: string };

export function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

/** Sends through the SMTP account in the environment. Returns true when the server accepted the message. Never throws. */
export async function sendMail(m: MailInput): Promise<boolean> {
  if (!smtpConfigured()) return false;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    ...(process.env.SMTP_ALLOW_SELF_SIGNED === "true" ? { tls: { rejectUnauthorized: false } } : {}),
  });
  try {
    await transport.sendMail({
      from: process.env.MAIL_FROM ?? process.env.EMAIL_FROM ?? `TM Digital Website <${process.env.SMTP_USER}>`,
      to: m.to,
      replyTo: m.replyTo,
      subject: m.subject.replace(/[\r\n]+/g, " "),
      text: m.text,
      html: m.html,
    });
    return true;
  } catch (err) {
    console.error("[enquiry] SMTP send failed:", (err as Error).message);
    return false;
  } finally {
    transport.close();
  }
}
