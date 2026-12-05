import type { Metadata } from "next";
import type { DocumentYear } from "@/content/documents";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { ExternalEmbedConsent } from "@/components/embeds/external-embed-consent";
import { SectionShell } from "@/components/layout/section-shell";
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
  buildAlternates,
  documentYearPath,
  routePath,
} from "@/lib/routes";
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
  const dict = getDictionary(lang);
  const title = `${dict.documents.title} ${year} · ${lang === "it"
    ? "ATLS"
    : "TKSV"}`;
  return {
    title,
    description: dict.meta.documentsDescription,
    alternates: buildAlternates(
      lang,
      documentYearPath("it", year),
      documentYearPath("de", year),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title,
      description: dict.meta.documentsDescription,
    },
  };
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

  return (
    <>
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
                  {documents.title}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{year}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <ExternalEmbedConsent
            locale={lang}
            provider="drive"
            iframeSrc={getDriveEmbedUrl(folderId)}
            iframeTitle={`${documents.title} ${year}`}
            externalUrl={getDriveFolderUrl(folderId)}
            title={embeds.driveTitle}
            description={embeds.driveDescription}
            acceptLabel={embeds.driveAccept}
            externalLabel={embeds.driveExternal}
            privacyNotePrefix={embeds.privacyNotePrefix}
            privacyLinkLabel={embeds.privacyLink}
            heightClass="h-[560px]"
          />
        </div>
      </SectionShell>
    </>
  );
}
