import type { DocumentYear } from "@/content/data/documents";
import type { DocumentsPageContent } from "@/content/pages/documents/schema";
import type { Locale } from "@/types/locale";
import { ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { SectionShell } from "@/components/layout/section-shell";
import { getDocumentYearCta } from "@/content/pages/documents/get";
import { documentYearPath, routePath } from "@/lib/routes/helpers";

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
    <SectionShell surface="paper" spacing="compact">
      <div className="grid gap-5 md:grid-cols-2">
        <Link
          href={documentYearPath(locale, currentYear)}
          className="m-card-link group flex flex-col justify-between gap-5 border border-border border-l-4 border-l-primary bg-card p-6 sm:p-7"
        >
          <h2 className="font-serif text-4xl leading-none tracking-tight text-foreground tabular-nums transition-colors group-hover:text-primary">
            <span className="sr-only">
              {content.yearPrefix}
              {" "}
            </span>
            {currentYear}
          </h2>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="inline-flex items-center gap-2 text-base font-medium text-primary">
              <span>{getDocumentYearCta(locale, currentYear)}</span>
              <ArrowRight className="m-arrow size-4" aria-hidden="true" />
            </span>
          </div>
        </Link>

        <Link
          href={routePath(locale, "documentsOthers")}
          className="m-card-link group flex flex-col justify-between gap-5 border border-border bg-secondary p-6 sm:p-7"
        >
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center border border-border bg-card text-primary">
              <FolderOpen className="size-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-serif text-2xl leading-snug text-foreground transition-colors group-hover:text-primary">
                {content.othersTitle}
              </h2>
              <p className="type-small text-foreground/90">
                {content.othersDescription}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="inline-flex items-center gap-2 text-base font-medium text-foreground transition-colors group-hover:text-primary">
              <span>{content.openCta}</span>
              <ArrowRight className="m-arrow size-4" aria-hidden="true" />
            </span>
          </div>
        </Link>
      </div>
    </SectionShell>
  );
}
