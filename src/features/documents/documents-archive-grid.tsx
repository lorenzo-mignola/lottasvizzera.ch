import type { DocumentYear } from "@/content/data/documents";
import type { Locale } from "@/types/locale";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { documentYearPath, routePath } from "@/lib/routes/helpers";

interface DocumentsArchiveGridProps {
  locale: Locale;
  heading: string;
  yearPrefix: string;
  years: readonly DocumentYear[];
  othersTitle: string;
  othersDescription: string;
  openCta: string;
}

export function DocumentsArchiveGrid({
  locale,
  heading,
  yearPrefix,
  years,
  othersTitle,
  othersDescription,
  openCta,
}: DocumentsArchiveGridProps) {
  return (
    <SectionShell surface="paper" spacing="compact">
      <div className="flex flex-col gap-8">
        <SectionHeader title={heading} />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {years.map(year => (
            <Link
              key={year}
              href={documentYearPath(locale, year)}
              className="m-card-link group flex min-h-16 items-center justify-between border border-border bg-card px-5 py-4"
            >
              <span className="font-serif text-2xl leading-none text-foreground tabular-nums transition-colors group-hover:text-primary">
                <span className="sr-only">
                  {yearPrefix}
                  {" "}
                </span>
                {year}
              </span>
              <ArrowRight
                className="m-arrow size-4 text-muted-foreground group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>

        <Link
          href={routePath(locale, "documentsOthers")}
          className="m-card-link group flex flex-col gap-2 border border-border bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <h3 className="font-serif text-xl leading-snug text-foreground transition-colors group-hover:text-primary">
              {othersTitle}
            </h3>
            <p className="type-body text-foreground/85">
              {othersDescription}
            </p>
          </div>
          <span className="inline-flex min-h-11 shrink-0 items-center gap-2 text-base font-medium text-foreground transition-colors group-hover:text-primary">
            <span>{openCta}</span>
            <ArrowRight className="m-arrow size-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </SectionShell>
  );
}
