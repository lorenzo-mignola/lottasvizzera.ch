"use client";

import type { FormattedMail } from "./formatters";
import type { FormSubmissionPayload } from "./schema";
import type { FormsContent } from "@/content/shared/forms/get";
import { useRef, useState } from "react";

export type FormStatus = "idle" | "submitting" | "success" | "error";

export function extractErrorCode(error: unknown): string | null {
  if (typeof error === "string") {
    return error;
  }
  if (typeof error === "object" && error !== null && "message" in error) {
    const { message } = error as { message: unknown };
    return typeof message === "string"
      ? message
      : null;
  }
  return null;
}

export function translateError(code: string, copy: FormsContent): string {
  if (code in copy.errors) {
    return copy.errors[code as keyof FormsContent["errors"]];
  }
  return copy.errors.required;
}

export function resolveFieldError(
  errors: readonly unknown[],
  copy: FormsContent,
): string | undefined {
  if (errors.length === 0) {
    return undefined;
  }
  const code = extractErrorCode(errors[0]);
  return code
    ? translateError(code, copy)
    : copy.errors.required;
}

export function useFormTransport() {
  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fallbackMail, setFallbackMail] = useState<FormattedMail | null>(null);
  const [validationErrorCount, setValidationErrorCount] = useState(0);

  function reset() {
    setStatus("idle");
    setFallbackMail(null);
    setValidationErrorCount(0);
    setWebsite("");
    setStartedAt(Date.now());
  }

  function focusFirstInvalid(fieldKeys: string[], idPrefix: string) {
    setValidationErrorCount(fieldKeys.length);
    setStatus("idle");
    setFallbackMail(null);

    const firstKey = fieldKeys[0];
    if (firstKey && formRef.current) {
      const el = formRef.current.querySelector<HTMLElement>(
        `[name="${firstKey}"], #${idPrefix}-${firstKey}`,
      );
      el?.focus();
    }
  }

  async function submitPayload(
    data: FormSubmissionPayload,
    formattedFallback: FormattedMail,
  ) {
    setValidationErrorCount(0);
    setFallbackMail(null);
    setStatus("submitting");

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        setStatus("error");
        setFallbackMail(formattedFallback);
        return;
      }

      setStatus("success");
    }
    catch {
      setStatus("error");
      setFallbackMail(formattedFallback);
    }
  }

  return {
    startedAt,
    formRef,
    website,
    setWebsite,
    status,
    fallbackMail,
    validationErrorCount,
    hasValidationErrors: validationErrorCount > 0,
    focusFirstInvalid,
    submitPayload,
    reset,
  };
}

export type FormTransport = ReturnType<typeof useFormTransport>;
