import type { Metadata } from "next";
import { FileDown } from "lucide-react";
import { CommitteeMemberCard } from "@/components/editorial/committee-member-card";
import { InnerHero } from "@/components/editorial/page-hero";
import { PartnerGrid } from "@/components/editorial/partner-grid";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { partners as partnersData } from "@/content/data/partners";
import { getAssociationPageContent } from "@/content/pages/association";
import { getPartnersPageContent } from "@/content/pages/partners";
import { getNavigationContent } from "@/content/shared/navigation";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes";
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
  const content = getPartnersPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "partners"),
    dePath: routePath("de", "partners"),
  });
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getPartnersPageContent(lang);
  const { writeViaClub } = getAssociationPageContent(lang);
  const nav = getNavigationContent(lang);
  const partnerContact = getCommitteeMember("boris");

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.partners,
      path: routePath(lang, "partners"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
      />

      <SectionShell surface="paper">
        <PartnerGrid
          partners={partnersData}
          locale={lang}
          mainHeading={content.mainSponsorsHeading}
          supportersHeading={content.supportersHeading}
          visitLabel={content.visitWebsite}
        />
      </SectionShell>

      <SectionShell surface="brand">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeader
              label={content.becomePartnerLabel}
              title={content.becomePartnerHeading}
              lead={content.becomePartnerBody}
              inverted
            />
            <div>
              <Button
                nativeButton={false}
                className="bg-card text-foreground hover:bg-secondary"
                render={(
                  <a
                    href={clubInfo.partnerDossierPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                )}
              >
                <FileDown data-icon="inline-start" />
                <span>{content.dossierCta}</span>
              </Button>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <p className="type-label text-primary-foreground/80">
              {content.contactLabel}
            </p>
            <CommitteeMemberCard
              member={partnerContact}
              locale={lang}
              writeViaClubLabel={writeViaClub}
            />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
