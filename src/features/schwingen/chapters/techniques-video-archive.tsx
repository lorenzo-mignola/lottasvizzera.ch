import type { TechniquesContent } from "@/content/pages/schwingen/types";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/data/club";

interface TechniquesVideoArchiveProps {
  videoArchive: TechniquesContent["videoArchive"];
}

export function TechniquesVideoArchive({
  videoArchive,
}: TechniquesVideoArchiveProps) {
  return (
    <SectionShell surface="sand" spacing="compact">
      <div className="flex flex-col gap-6 border border-border bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <p className="type-label text-primary">
            {videoArchive.label}
          </p>
          <h2 className="type-h3 text-foreground">
            {videoArchive.title}
          </h2>
          <p className="type-body max-w-[62ch] text-foreground/90">
            {videoArchive.body}
          </p>
        </div>
        <div className="shrink-0">
          <Button
            variant="outline"
            nativeButton={false}
            render={(
              <a
                href={clubInfo.links.esvVideos}
                target="_blank"
                rel="noopener noreferrer"
              />
            )}
          >
            <span>{videoArchive.cta}</span>
            <ArrowUpRight className="m-arrow" data-icon="inline-end" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
