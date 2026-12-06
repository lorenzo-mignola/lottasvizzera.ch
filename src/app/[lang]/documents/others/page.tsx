import type { Metadata } from "next";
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
  documentYears,
  getDriveEmbedUrl,
  getDriveFolderUrl,
  othersDocumentFolders,
} from "@/content/documents";
import { getDictionary } from "@/content/ui";
import { documentYearPath, routePath } from "@/lib/routes";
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
  const title
    = lang === "it"
      ? `${dict.documents.othersTitle} · Archivio ufficiale ATLS`
      : `${dict.documents.othersTitle} · Offizielles Archiv TKSV`;

  return buildPageMetadata({
    locale: lang,
    title,
    description: dict.documents.othersDescription,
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
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { documents, embeds } = dict;
  const folderId = othersDocumentFolders[lang];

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
      name: documents.othersTitle,
      path: routePath(lang, "documentsOthers"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />

      <InnerHero
        label={documents.label}
        title={documents.othersTitle}
        lead={documents.othersDescription}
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
                <BreadcrumbPage>{documents.othersTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <ExternalFrame
            iframeSrc={getDriveEmbedUrl(folderId)}
            iframeTitle={documents.othersTitle}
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
              {documentYears.map(y => (
                <Link
                  key={y}
                  href={documentYearPath(lang, y)}
                  className="inline-flex min-h-11 items-center border border-border bg-card px-4 text-[0.9375rem] font-medium text-foreground tabular-nums transition-colors hover:border-foreground hover:text-primary"
                >
                  {y}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </SectionShell>
    </>
  );
}
