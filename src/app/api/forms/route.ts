import type { FormSubmissionPayload } from "@/features/forms/schema";
import { Buffer } from "node:buffer";
import { NextResponse } from "next/server";
import {
  formatEventText,
  formatMembershipText,
  formatTrialText,
} from "@/features/forms/formatters";
import { formSubmissionSchema } from "@/features/forms/schema";
import { sendNotificationEmail } from "@/lib/mailer";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20 * 1024;
const MIN_FILL_MS = 3000;

function formatSubmission(payload: FormSubmissionPayload) {
  if (payload.kind === "membership") {
    return formatMembershipText(payload);
  }
  if (payload.kind === "trial") {
    return formatTrialText(payload);
  }
  return formatEventText(payload);
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) {
    return true;
  }

  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  }
  catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "origin_mismatch" }, { status: 403 });
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  }
  catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = formSubmissionSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation_failed",
        issues: parsed.error.issues.map(issue => ({
          path: issue.path.join("."),
          code: issue.message,
        })),
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot: risponde 200 silenziosamente senza inviare email
  if (data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Tempo minimo compilazione (anti-bot senza CAPTCHA)
  const elapsed = Date.now() - data.startedAt;
  if (elapsed < MIN_FILL_MS) {
    return NextResponse.json({ ok: false, error: "too_fast" }, { status: 429 });
  }

  try {
    const formatted = formatSubmission(data);
    await sendNotificationEmail({
      replyTo: data.email || undefined,
      subject: formatted.subject,
      text: formatted.body,
    });
    return NextResponse.json({ ok: true });
  }
  catch (err) {
    console.error("[forms] Invio email SMTP fallito:", err);
    return NextResponse.json({ ok: false, error: "mail_failed" }, { status: 503 });
  }
}
