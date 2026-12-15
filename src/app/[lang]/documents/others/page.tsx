import type { Metadata } from "next";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { othersDocumentFolders } from "@/content/data/documents";
import { getDocumentsPageContent } from "@/content/pages/documents/get";
import { getEmbedsContent } from "@/content/shared/embeds/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { DocumentFolderView } from "@/features/documents/document-folder-view";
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
    title: content.meta.othersTitle,
    description: content.othersDescription,
    itPath: routePath("it", "documentsOthers"),
    dePath: routePath("de", "documentsOthers"),
    noIndex: true,
  });
}

export default async function DocumentsOthersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getDocumentsPageContent(lang);
  const nav = getNavigationContent(lang);
  const embeds = getEmbedsContent(lang);
  const homePath = routePath(lang, "home");
  const docsPath = routePath(lang, "documents");
  const othersPath = routePath(lang, "documentsOthers");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: content.breadcrumbSection, path: docsPath },
    { name: content.othersTitle, path: othersPath },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={content.label}
        title={content.othersTitle}
        lead={content.othersDescription}
      />
      <DocumentFolderView
        locale={lang}
        breadcrumbItems={[
          { label: nav.home, href: homePath },
          { label: content.breadcrumbSection, href: docsPath },
          { label: content.othersTitle },
        ]}
        folderId={othersDocumentFolders[lang]}
        frameTitle={content.othersTitle}
        embeds={embeds}
        otherYearsHeading={content.otherYearsHeading}
      />
    </>
  );
}
