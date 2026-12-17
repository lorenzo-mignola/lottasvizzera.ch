import type { Metadata } from "next";
import { FileDown } from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { BrandCtaBand } from "@/components/shared/brand-cta-band";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { partners } from "@/content/data/partners";
import { getPartnersPageContent } from "@/content/pages/partners/get";
import { getCommonContent } from "@/content/shared/common/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { CommitteeMemberCard } from "@/features/association/committee-member-card";
import { PartnerGrid } from "@/features/partners/partner-grid";
import { buildHomeBreadcrumbs, requireLocale, resolveLocale } from "@/lib/page-helpers";
import { routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const { meta } = getPartnersPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: meta.title,
    description: meta.description,
    itPath: routePath("it", "partners"),
    dePath: routePath("de", "partners"),
  });
}

export default async function PartnersPage({ params }: PageProps) {
  const lang = await requireLocale(params);
  const content = getPartnersPageContent(lang);
  const { writeViaClub } = getCommonContent(lang);
  const nav = getNavigationContent(lang);
  const partnersPath = routePath(lang, "partners");
  const partnerContact = getCommitteeMember("boris");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.partners, path: partnersPath },
  ]);
  const dossierLink = (
    <a href={clubInfo.partnerDossierPdfUrl} target="_blank" rel="noopener noreferrer" />
  );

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
              { label: nav.partners },
            ]}
          />
        )}
        title={content.title}
        lead={content.lead}
      />
      <SectionShell surface="sand">
        <PartnerGrid
          partners={partners}
          locale={lang}
          mainHeading={content.mainSponsorsHeading}
          supportersHeading={content.supportersHeading}
          visitLabel={content.visitWebsite}
        />
      </SectionShell>
      <BrandCtaBand
        title={content.becomePartnerHeading}
        lead={content.becomePartnerBody}
        actions={(
          <Button nativeButton={false} className="bg-card text-foreground hover:bg-secondary" render={dossierLink}>
            <FileDown data-icon="inline-start" />
            <span>{content.dossierCta}</span>
          </Button>
        )}
        side={(
          <div className="flex flex-col gap-3">
            <p className="type-label text-primary-foreground/80">{content.contactLabel}</p>
            <CommitteeMemberCard member={partnerContact} locale={lang} writeViaClubLabel={writeViaClub} />
          </div>
        )}
      />
    </>
  );
}
