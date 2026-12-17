import type { PageBreadcrumbItem } from "@/components/shared/page-breadcrumb";
import type { DocumentYear } from "@/content/data/documents";
import type { EmbedsContent } from "@/content/shared/embeds/schema";
import type { Locale } from "@/types/locale";
import { SectionShell } from "@/components/layout/section-shell";
import { ExternalFrame } from "@/components/shared/external-frame";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { getDriveEmbedUrl, getDriveFolderUrl } from "@/content/data/documents";
import { DocumentArchiveNav } from "./document-archive-nav";

interface DocumentFolderViewProps {
  locale: Locale;
  breadcrumbItems: PageBreadcrumbItem[];
  folderId: string;
  frameTitle: string;
  embeds: EmbedsContent;
  otherYearsHeading: string;
  activeYear?: DocumentYear;
  othersLink?: { href: string; label: string };
}

export function DocumentFolderView({
  locale,
  breadcrumbItems,
  folderId,
  frameTitle,
  embeds,
  otherYearsHeading,
  activeYear,
  othersLink,
}: DocumentFolderViewProps) {
  return (
    <SectionShell surface="paper" spacing="compact">
      <div className="flex flex-col gap-8">
        <PageBreadcrumb items={breadcrumbItems} />

        <ExternalFrame
          iframeSrc={getDriveEmbedUrl(folderId)}
          iframeTitle={frameTitle}
          externalUrl={getDriveFolderUrl(folderId)}
          externalLabel={embeds.documentsExternal}
          loadingLabel={embeds.documentsLoading}
          heightClass="h-[600px]"
        />

        <DocumentArchiveNav
          locale={locale}
          heading={otherYearsHeading}
          activeYear={activeYear}
          othersLink={othersLink}
        />
      </div>
    </SectionShell>
  );
}
