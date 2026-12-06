import type { Metadata } from "next";
import type { DocumentYear } from "@/content/documents";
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
} from "@/content/documents";
import { getDictionary } from "@/content/ui";
import {
  documentYearPath,
  routePath,
} from "@/lib/routes";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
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
  const title
    = lang === "it"
      ? `Documenti ${year} · Archivio ufficiale ATLS`
      : `Dokumente ${year} · Offizielles Archiv TKSV`;
  const description
    = lang === "it"
      ? `Consulta verbali, rapporti, programmi e documenti ufficiali dell'anno ${year} dell'Associazione Ticinese di Lotta Svizzera (ATLS).`
      : `Protokolle, Berichte, Programme und offizielle Dokumente des Jahres ${year} des Tessiner Kantonal-Schwingerverbands (TKSV).`;

  return buildPageMetadata({
    locale: lang,
    title,
    description,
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

  const dict = getDictionary(lang);
  const { documents, embeds } = dict;
  const folderId = documentFoldersByYear[year][lang];

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: documents.breadcrumbSection,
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
        label={documents.label}
        title={`${documents.yearPrefix} ${year}`}
        lead={documents.lead}
      />

      <SectionShell surface="paper" spacing="compact">
        <div className="space-y-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={routePath(lang, "home")} />}>
                  {documents.breadcrumbHome}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={routePath(lang, "documents")} />}>
                  {documents.breadcrumbSection}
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
            iframeTitle={`${documents.yearPrefix} ${year}`}
            externalUrl={getDriveFolderUrl(folderId)}
            externalLabel={embeds.documentsExternal}
            loadingLabel={embeds.documentsLoading}
            heightClass="h-[600px]"
          />

          <nav
            aria-label={documents.otherYearsHeading}
            className="space-y-3 border-t border-border pt-8"
          >
            <p className="type-label text-muted-foreground">
              {documents.otherYearsHeading}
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
                {documents.othersTitle}
              </Link>
            </div>
          </nav>
        </div>
      </SectionShell>
    </>
  );
}
