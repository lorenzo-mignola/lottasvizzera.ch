import type { Metadata } from "next";
import { ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/editorial/page-hero";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { documentYears } from "@/content/data/documents";
import { getDocumentsPageContent } from "@/content/pages/documents";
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
        label={content.label}
        title={content.title}
        lead={content.lead}
      />

      <SectionShell surface="paper">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {documentYears.map(year => (
            <Link
              key={year}
              href={documentYearPath(lang, year)}
              className="m-card-link group flex items-center justify-between border border-border bg-card p-6"
            >
              <div className="flex flex-col gap-1">
                <p className="type-label text-muted-foreground">
                  {content.yearPrefix}
                </p>
                <p className="type-stat text-foreground group-hover:text-primary">
                  {year}
                </p>
              </div>
              <ArrowRight
                className="m-arrow size-5 text-muted-foreground group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          ))}

          <Link
            href={routePath(lang, "documentsOthers")}
            className="m-card-link group flex items-center justify-between gap-4 border border-border bg-secondary p-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center border border-border bg-card text-primary">
                <FolderOpen className="size-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-serif text-xl leading-snug text-foreground group-hover:text-primary">
                  {content.othersTitle}
                </h2>
                <p className="type-small text-foreground">
                  {content.othersDescription}
                </p>
              </div>
            </div>
            <ArrowRight
              className="m-arrow size-5 shrink-0 text-muted-foreground group-hover:text-primary"
              aria-hidden="true"
            />
          </Link>
        </div>
      </SectionShell>
    </>
  );
}
