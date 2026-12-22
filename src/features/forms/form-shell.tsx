"use client";

import type { FormEvent, ReactNode } from "react";
import type { FormTransport } from "./use-form-transport";
import type { FormsContent } from "@/content/shared/forms/get";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { FormFallbackAlert } from "./form-fallback-alert";

interface FormShellProps {
  transport: FormTransport;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onReset?: () => void;
  honeypotId: string;
  copy: FormsContent;
  clubEmail: string;
  successMessage: string;
  submitLabel: string;
  header?: ReactNode;
  children: ReactNode;
}

export function FormShell({
  transport,
  onSubmit,
  onReset,
  honeypotId,
  copy,
  clubEmail,
  successMessage,
  submitLabel,
  header,
  children,
}: FormShellProps) {
  const { formRef, website, setWebsite, status, hasValidationErrors, fallbackMail } = transport;

  if (status === "success") {
    return (
      <Alert role="status" className="flex flex-col gap-4 border-primary/40 bg-card p-6">
        <div className="flex flex-col gap-2">
          <AlertTitle className="font-serif text-2xl font-normal text-foreground">{copy.successTitle}</AlertTitle>
          <AlertDescription className="text-base text-foreground/90">{successMessage}</AlertDescription>
        </div>
        {onReset && (
          <div>
            <Button type="button" variant="outline" onClick={onReset}>{copy.sendAnother}</Button>
          </div>
        )}
      </Alert>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex h-full flex-col gap-8 border border-border bg-card p-6 sm:p-8">
      {header}
      <p className="type-small text-foreground/85">{copy.requiredNote}</p>

      {/* Honeypot invisibile anti-spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={honeypotId}>Website</label>
        <input id={honeypotId} name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
      </div>

      <FieldGroup>{children}</FieldGroup>

      {hasValidationErrors && (
        <Alert role="alert" variant="destructive">
          <AlertDescription>{copy.validationSummary}</AlertDescription>
        </Alert>
      )}

      {status === "error" && fallbackMail && (
        <FormFallbackAlert
          clubEmail={clubEmail}
          title={copy.errorTitle}
          intro={copy.errorFallbackIntro}
          subject={fallbackMail.subject}
          body={fallbackMail.body}
          openMailtoLabel={copy.openMailtoLabel}
          copyTextLabel={copy.copyTextLabel}
          copiedLabel={copy.copiedLabel}
        />
      )}

      <div>
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" && <Spinner data-icon="inline-start" />}
          <span>
            {status === "submitting"
              ? copy.submitting
              : submitLabel}
          </span>
        </Button>
      </div>
    </form>
  );
}
