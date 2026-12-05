"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/club";

interface FormFallbackAlertProps {
  title: string;
  intro: string;
  subject: string;
  body: string;
  openMailtoLabel: string;
  copyTextLabel: string;
  copiedLabel: string;
}

export function FormFallbackAlert({
  title,
  intro,
  subject,
  body,
  openMailtoLabel,
  copyTextLabel,
  copiedLabel,
}: FormFallbackAlertProps) {
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${clubInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(setCopied, 3000, false);
    }
    catch {
      // Clipboard API non disponibile
    }
  }

  return (
    <Alert variant="destructive" role="alert">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="space-y-4">
        <p>{intro}</p>
        <div className="flex flex-wrap gap-3">
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={<a href={mailtoHref} />}
          >
            <Mail data-icon="inline-start" />
            <span>{openMailtoLabel}</span>
          </Button>
          <Button size="sm" type="button" variant="secondary" onClick={handleCopy}>
            {copied
              ? <Check data-icon="inline-start" />
              : <Copy data-icon="inline-start" />}
            <span>{copied ? copiedLabel : copyTextLabel}</span>
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
