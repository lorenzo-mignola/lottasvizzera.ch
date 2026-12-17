import type { DocumentYear } from "@/content/data/documents";
import type { DocumentsPageContent } from "@/content/pages/documents/schema";
import type { Locale } from "@/types/locale";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { getDocumentYearCta } from "@/content/pages/documents/get";
import { documentYearPath } from "@/lib/routes/helpers";

interface DocumentsFeaturedCardsProps {
  locale: Locale;
  currentYear: DocumentYear;
  content: DocumentsPageContent;
}

export function DocumentsFeaturedCards({
  locale,
  currentYear,
  content,
}: DocumentsFeaturedCardsProps) {
  return (
    <SectionShell surface="sand" spacing="compact">
      <div className="flex flex-col gap-6 border border-foreground/25 bg-card p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-5xl leading-none tracking-tight text-foreground tabular-nums sm:text-6xl">
            <span className="sr-only">
              {content.yearPrefix}
              {" "}
            </span>
            {currentYear}
          </h2>
          <p className="type-body max-w-[54ch] text-foreground">
            {content.latestYearDescription}
          </p>
        </div>

        <div className="shrink-0">
          <Button
            nativeButton={false}
            render={<Link href={documentYearPath(locale, currentYear)} />}
          >
            <span>{getDocumentYearCta(locale, currentYear)}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
