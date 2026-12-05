"use client";

import type { Locale } from "@/types/locale";
import { ArrowUpRight, FolderOpen, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { routePath } from "@/lib/routes";
import { useExternalConsent } from "./consent-context";

interface ExternalEmbedConsentProps {
  locale: Locale;
  provider: "maps" | "drive";
  iframeSrc: string;
  iframeTitle: string;
  externalUrl: string;
  title: string;
  description: string;
  acceptLabel: string;
  externalLabel: string;
  privacyNotePrefix: string;
  privacyLinkLabel: string;
  heightClass?: string;
}

export function ExternalEmbedConsent({
  locale,
  provider,
  iframeSrc,
  iframeTitle,
  externalUrl,
  title,
  description,
  acceptLabel,
  externalLabel,
  privacyNotePrefix,
  privacyLinkLabel,
  heightClass = "h-[460px]",
}: ExternalEmbedConsentProps) {
  const { hasConsent, grantConsent } = useExternalConsent();
  const Icon = provider === "maps"
    ? MapPin
    : FolderOpen;

  if (hasConsent) {
    return (
      <div className="space-y-3">
        <div className={`w-full overflow-hidden border border-border bg-card ${heightClass}`}>
          <iframe
            src={iframeSrc}
            title={iframeTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
        <div className="flex justify-end">
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            <span>{externalLabel}</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="max-w-xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center border border-border bg-secondary text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <h3 className="type-h3 text-foreground">{title}</h3>
        </div>

        <p className="type-body text-muted-foreground">{description}</p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button type="button" onClick={grantConsent}>
            {acceptLabel}
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={(
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            )}
          >
            <span>{externalLabel}</span>
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">
          {privacyNotePrefix}
          {" "}
          <Link
            href={routePath(locale, "privacy")}
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            {privacyLinkLabel}
          </Link>
          .
        </p>
      </div>
    </Card>
  );
}
