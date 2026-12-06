import type { Metadata } from "next";
import { ArrowRight, FolderOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { documentYears } from "@/content/documents";
import { getDictionary } from "@/content/ui";
import {
  documentYearPath,
  routePath,
} from "@/lib/routes";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { isLocale } from "@/types/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return {};
  }
  const dict = getDictionary(lang);
  return buildPageMetadata({
    locale: lang,
    title: dict.meta.documentsTitle,
    description: dict.meta.documentsDescription,
    itPath: routePath("it", "documents"),
    dePath: routePath("de", "documents"),
  });
}

export default async function DocumentsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { documents } = dict;

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: documents.breadcrumbSection,
      path: routePath(lang, "documents"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={documents.label}
        title={documents.title}
        lead={documents.lead}
      />

      <SectionShell surface="paper">
        <div className="space-y-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {documentYears.map(year => (
              <Link
                key={year}
                href={documentYearPath(lang, year)}
                className="m-card-link group flex items-center justify-between border border-border bg-card p-6"
              >
                <div className="space-y-1">
                  <p className="type-label text-muted-foreground">
                    {documents.yearPrefix}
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
              className="m-card-link group flex items-center justify-between border border-border bg-secondary p-6 sm:col-span-2 lg:col-span-3"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center border border-border bg-card text-primary">
                  <FolderOpen className="size-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl text-foreground group-hover:text-primary">
                    {documents.othersTitle}
                  </h2>
                  <p className="type-body text-foreground/90">
                    {documents.othersDescription}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="m-arrow size-5 shrink-0 text-muted-foreground group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
