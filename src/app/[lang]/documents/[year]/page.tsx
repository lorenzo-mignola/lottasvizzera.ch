import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import {
  documentFoldersByYear,
  documentYears,
  isDocumentYear,
} from "@/content/data/documents";
import {
  getDocumentsPageContent,
  getDocumentYearMeta,
} from "@/content/pages/documents/get";
import { getEmbedsContent } from "@/content/shared/embeds/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { DocumentFolderView } from "@/features/documents/document-folder-view";
import { buildHomeBreadcrumbs } from "@/lib/page-helpers";
import { documentYearPath, routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { isLocale, locales } from "@/types/locale";

interface PageProps {
  params: Promise<{ lang: string; year: string }>;
}

export function generateStaticParams() {
  return locales.flatMap(lang => documentYears.map(year => ({ lang, year })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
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

export default async function DocumentsYearPage({ params }: PageProps) {
  const { lang, year } = await params;
  if (!isLocale(lang) || !isDocumentYear(year)) {
    notFound();
  }

  const content = getDocumentsPageContent(lang);
  const nav = getNavigationContent(lang);
  const embeds = getEmbedsContent(lang);
  const homePath = routePath(lang, "home");
  const docsPath = routePath(lang, "documents");
  const yearPath = documentYearPath(lang, year);
  const title = `${content.yearPrefix} ${year}`;
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: content.breadcrumbSection, path: docsPath },
    { name: year, path: yearPath },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero label={content.label} title={title} lead={content.lead} />
      <DocumentFolderView
        locale={lang}
        breadcrumbItems={[
          { label: nav.home, href: homePath },
          { label: content.breadcrumbSection, href: docsPath },
          { label: year },
        ]}
        folderId={documentFoldersByYear[year][lang]}
        frameTitle={title}
        embeds={embeds}
        otherYearsHeading={content.otherYearsHeading}
        activeYear={year}
        othersLink={{
          href: routePath(lang, "documentsOthers"),
          label: content.othersTitle,
        }}
      />
    </>
  );
}
