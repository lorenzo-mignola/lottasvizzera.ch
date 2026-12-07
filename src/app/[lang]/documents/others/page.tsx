import type { Metadata } from "next";
import Link from "next/link";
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
} from "@/content/data/documents";
import { getDocumentsPageContent } from "@/content/pages/documents";
import { getEmbedsContent } from "@/content/shared/embeds";
import { getNavigationContent } from "@/content/shared/navigation";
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
  const folderId = othersDocumentFolders[lang];

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: content.breadcrumbSection,
      path: routePath(lang, "documents"),
    },
    {
      name: content.othersTitle,
      path: routePath(lang, "documentsOthers"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />

      <InnerHero
        label={content.label}
        title={content.othersTitle}
        lead={content.othersDescription}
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
                <BreadcrumbPage>{content.othersTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <ExternalFrame
            iframeSrc={getDriveEmbedUrl(folderId)}
            iframeTitle={content.othersTitle}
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
              {documentYears.map(year => (
                <Link
                  key={year}
                  href={documentYearPath(lang, year)}
                  className="inline-flex min-h-11 items-center border border-border bg-card px-4 text-[0.9375rem] font-medium text-foreground tabular-nums transition-colors hover:border-foreground hover:text-primary"
                >
                  {year}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </SectionShell>
    </>
  );
}
