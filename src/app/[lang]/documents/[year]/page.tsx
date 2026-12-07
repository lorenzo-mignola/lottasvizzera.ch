import type { Metadata } from "next";
import type { DocumentYear } from "@/content/data/documents";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { ExternalFrame } from "@/components/embeds/external-frame";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  documentFoldersByYear,
  documentYears,
  getDriveEmbedUrl,
  getDriveFolderUrl,
  isDocumentYear,
} from "@/content/data/documents";
import {
  getDocumentsPageContent,
  getDocumentYearMeta,
} from "@/content/pages/documents";
import { getEmbedsContent } from "@/content/shared/embeds";
import { getNavigationContent } from "@/content/shared/navigation";
import { buildHomeBreadcrumbs } from "@/lib/page-helpers";
import { documentYearPath, routePath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { isLocale, locales } from "@/types/locale";

export function generateStaticParams() {
  const result: Array<{ lang: Locale; year: DocumentYear }> = [];
  for (const lang of locales) {
    for (const year of documentYears) {
      result.push({ lang, year });
    }
  }
  return result;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; year: string }>;
}): Promise<Metadata> {
  const { lang, year } = await params;
  if (!isLocale(lang) || !isDocumentYear(year)) {
    return {};
  }
  const meta = getDocumentYearMeta(lang, year);
  return buildPageMetadata({
    locale: lang,
    title: meta.title,
    description: meta.description,
    itPath: documentYearPath("it", year),
    dePath: documentYearPath("de", year),
    noIndex: true,
  });
}

export default async function DocumentsYearPage({
  params,
}: {
  params: Promise<{ lang: string; year: string }>;
}) {
  const { lang, year } = await params;
  if (!isLocale(lang) || !isDocumentYear(year)) {
    notFound();
  }

  const content = getDocumentsPageContent(lang);
  const nav = getNavigationContent(lang);
  const embeds = getEmbedsContent(lang);
  const folderId = documentFoldersByYear[year][lang];

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: content.breadcrumbSection,
      path: routePath(lang, "documents"),
    },
    {
      name: year,
      path: documentYearPath(lang, year),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />

      <InnerHero
        label={content.label}
        title={`${content.yearPrefix} ${year}`}
        lead={content.lead}
      />

      <SectionShell surface="paper" spacing="compact">
        <div className="space-y-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={routePath(lang, "home")} />}>
                  {nav.home}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={routePath(lang, "documents")} />}>
                  {content.breadcrumbSection}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{year}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <ExternalFrame
            iframeSrc={getDriveEmbedUrl(folderId)}
            iframeTitle={`${content.yearPrefix} ${year}`}
            externalUrl={getDriveFolderUrl(folderId)}
            externalLabel={embeds.documentsExternal}
            loadingLabel={embeds.documentsLoading}
            heightClass="h-[600px]"
          />

          <nav
            aria-label={content.otherYearsHeading}
            className="space-y-3 border-t border-border pt-8"
          >
            <p className="type-label text-muted-foreground">
              {content.otherYearsHeading}
            </p>
            <div className="flex flex-wrap gap-2">
              {documentYears.map((y) => {
                const active = y === year;
                return (
                  <Link
                    key={y}
                    href={documentYearPath(lang, y)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center border px-4 text-[0.9375rem] font-medium tabular-nums transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-foreground hover:text-primary",
                    )}
                  >
                    {y}
                  </Link>
                );
              })}
              <Link
                href={routePath(lang, "documentsOthers")}
                className="inline-flex min-h-11 items-center border border-border bg-secondary px-4 text-[0.9375rem] font-medium text-foreground transition-colors hover:border-foreground hover:text-primary"
              >
                {content.othersTitle}
              </Link>
            </div>
          </nav>
        </div>
      </SectionShell>
    </>
  );
}
