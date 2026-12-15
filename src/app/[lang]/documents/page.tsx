import type { Metadata } from "next";
import { ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/editorial/page-hero";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { documentYears } from "@/content/data/documents";
import {
  getDocumentsPageContent,
  getDocumentYearCta,
} from "@/content/pages/documents";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { documentYearPath, routePath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getDocumentsPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "documents"),
    dePath: routePath("de", "documents"),
  });
}

export default async function DocumentsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getDocumentsPageContent(lang);
  const [currentYear, ...archiveYears] = documentYears;

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: content.breadcrumbSection,
      path: routePath(lang, "documents"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        title={content.title}
        lead={content.lead}
      />

      <SectionShell surface="paper" spacing="compact">
        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href={documentYearPath(lang, currentYear)}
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
                <span>{getDocumentYearCta(lang, currentYear)}</span>
                <ArrowRight
                  className="m-arrow size-4"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>

          <Link
            href={routePath(lang, "documentsOthers")}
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
                <ArrowRight
                  className="m-arrow size-4"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </div>
      </SectionShell>

      <SectionShell surface="sand" spacing="compact">
        <div className="space-y-8">
          <SectionHeader title={content.archiveHeading} />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {archiveYears.map(year => (
              <Link
                key={year}
                href={documentYearPath(lang, year)}
                className="m-card-link group flex min-h-16 items-center justify-between border border-border bg-card px-5 py-4"
              >
                <span className="font-serif text-2xl leading-none text-foreground tabular-nums transition-colors group-hover:text-primary">
                  <span className="sr-only">
                    {content.yearPrefix}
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
    </>
  );
}
