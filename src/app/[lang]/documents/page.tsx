import type { Metadata } from "next";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { documentYears } from "@/content/data/documents";
import { getDocumentsPageContent } from "@/content/pages/documents/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { DocumentsArchiveGrid } from "@/features/documents/documents-archive-grid";
import { DocumentsFeaturedCards } from "@/features/documents/documents-featured-cards";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";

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
  const nav = getNavigationContent(lang);
  const [currentYear, ...archiveYears] = documentYears;
  const docsPath = routePath(lang, "documents");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: content.breadcrumbSection, path: docsPath },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        breadcrumb={(
          <PageBreadcrumb
            items={[
              {
                label: nav.association,
                href: routePath(lang, "association"),
              },
              { label: content.breadcrumbSection },
            ]}
          />
        )}
        title={content.title}
        lead={content.lead}
      />
      <DocumentsFeaturedCards
        locale={lang}
        currentYear={currentYear}
        content={content}
      />
      <DocumentsArchiveGrid
        locale={lang}
        heading={content.archiveHeading}
        yearPrefix={content.yearPrefix}
        years={archiveYears}
        othersTitle={content.othersTitle}
        othersDescription={content.othersDescription}
        openCta={content.openCta}
      />
    </>
  );
}
