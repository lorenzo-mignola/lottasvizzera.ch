"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

interface ExternalFrameProps {
  iframeSrc: string;
  iframeTitle: string;
  externalUrl: string;
  externalLabel: string;
  loadingLabel: string;
  heightClass?: string;
}

export function ExternalFrame({
  iframeSrc,
  iframeTitle,
  externalUrl,
  externalLabel,
  loadingLabel,
  heightClass = "h-[460px]",
}: ExternalFrameProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "relative w-full overflow-hidden border border-border bg-card",
          heightClass,
        )}
      >
        {!loaded && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2.5 bg-secondary/50 text-sm font-medium text-muted-foreground"
          >
            <Spinner className="size-4 text-primary" />
            <span>{loadingLabel}</span>
          </div>
        )}

        <iframe
          src={iframeSrc}
          title={iframeTitle}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          className={cn(
            "h-full w-full border-0 transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      </div>

      <div className="flex justify-end">
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="m-link inline-flex items-center gap-1.5 text-base font-medium text-primary"
        >
          <span>{externalLabel}</span>
          <ArrowUpRight className="m-arrow size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
