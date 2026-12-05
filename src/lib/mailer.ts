import type { Transporter } from "nodemailer";
import type { FormSubmissionPayload } from "@/lib/forms-schema";
import nodemailer from "nodemailer";
import { getServerEnv } from "@/lib/env";
import { formatEventText, formatMembershipText } from "@/lib/forms-schema";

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

export async function sendFormEmail(
  payload: FormSubmissionPayload,
): Promise<void> {
  const env = getServerEnv();
  const formatted
    = payload.kind === "membership"
      ? formatMembershipText(payload)
      : formatEventText(payload);

  const mailer = getTransporter();
  await mailer.sendMail({
    from: env.FORMS_FROM_EMAIL,
    to: env.FORMS_RECIPIENT_EMAIL,
    replyTo: sanitizeHeader(payload.email),
    subject: sanitizeHeader(formatted.subject),
    text: formatted.body,
  });
}
