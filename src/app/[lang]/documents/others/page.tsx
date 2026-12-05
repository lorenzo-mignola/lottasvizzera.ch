import type { Metadata } from "next";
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
  getDriveEmbedUrl,
  getDriveFolderUrl,
  othersDocumentFolders,
} from "@/content/documents";
import { getDictionary } from "@/content/ui";
import { buildAlternates, routePath } from "@/lib/routes";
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
  const title = `${dict.documents.othersTitle} · ${lang === "it"
    ? "ATLS"
    : "TKSV"}`;
  return {
    title,
    description: dict.documents.othersDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "documentsOthers"),
      routePath("de", "documentsOthers"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title,
      description: dict.documents.othersDescription,
    },
  };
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

  return (
    <>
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
                  {documents.title}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{documents.othersTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <ExternalEmbedConsent
            locale={lang}
            provider="drive"
            iframeSrc={getDriveEmbedUrl(folderId)}
            iframeTitle={documents.othersTitle}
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
