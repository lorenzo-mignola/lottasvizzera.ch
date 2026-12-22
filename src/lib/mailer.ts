import type { Transporter } from "nodemailer";
import nodemailer from "nodemailer";
import { getServerEnv } from "@/lib/env";

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (transporter) {
    return transporter;
  }

  const env = getServerEnv();
  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });

  return transporter;
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, "").trim();
}

export async function sendNotificationEmail(options: {
  replyTo?: string;
  subject: string;
  text: string;
}): Promise<void> {
  const env = getServerEnv();
  const mailer = getTransporter();
  const replyTo = options.replyTo
    ? sanitizeHeader(options.replyTo)
    : "";
  await mailer.sendMail({
    from: env.FORMS_FROM_EMAIL,
    to: env.FORMS_RECIPIENT_EMAIL,
    ...(replyTo
      ? { replyTo }
      : {}),
    subject: sanitizeHeader(options.subject),
    text: options.text,
  });
}
