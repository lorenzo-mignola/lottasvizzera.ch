import type { DocumentYear } from "@/content/data/documents";
import type { Locale } from "@/types/locale";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { documentYearPath } from "@/lib/routes/helpers";

interface DocumentsArchiveGridProps {
  locale: Locale;
  heading: string;
  yearPrefix: string;
  years: readonly DocumentYear[];
}

export function DocumentsArchiveGrid({
  locale,
  heading,
  yearPrefix,
  years,
}: DocumentsArchiveGridProps) {
  return (
    <SectionShell surface="sand" spacing="compact">
      <div className="space-y-8">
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
      </div>
    </SectionShell>
  );
}
