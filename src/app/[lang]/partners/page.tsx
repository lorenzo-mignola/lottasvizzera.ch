import type { Metadata } from "next";
import { FileDown } from "lucide-react";
import { notFound } from "next/navigation";
import { CommitteeMemberCard } from "@/components/editorial/committee-member-card";
import { InnerHero } from "@/components/editorial/page-hero";
import { PartnerGrid } from "@/components/editorial/partner-grid";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/club";
import { committeeMembers } from "@/content/committee";
import { partners as partnersData } from "@/content/partners";
import { getDictionary } from "@/content/ui";
import { routePath } from "@/lib/routes";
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
  return buildPageMetadata({
    locale: lang,
    title: dict.meta.partnersTitle,
    description: dict.meta.partnersDescription,
    itPath: routePath("it", "partners"),
    dePath: routePath("de", "partners"),
  });
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { partners } = dict;
  const boris = committeeMembers.find(m => m.id === "boris");

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: dict.documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: dict.nav.partners,
      path: routePath(lang, "partners"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={partners.label}
        title={partners.title}
        lead={partners.lead}
      />

      <SectionShell surface="paper">
        <PartnerGrid
          partners={partnersData}
          locale={lang}
          mainHeading={partners.mainSponsorsHeading}
          supportersHeading={partners.supportersHeading}
          visitLabel={partners.visitWebsite}
        />
      </SectionShell>

      <SectionShell surface="brand">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeader
              label={partners.becomePartnerLabel}
              title={partners.becomePartnerHeading}
              lead={partners.becomePartnerBody}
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
                <span>{partners.dossierCta}</span>
              </Button>
            </div>
          </div>

          {boris && (
            <div className="space-y-3 lg:col-span-5">
              <p className="type-label text-primary-foreground/80">
                {partners.contactLabel}
              </p>
              <CommitteeMemberCard
                member={boris}
                locale={lang}
                writeViaClubLabel={dict.association.writeViaClub}
              />
            </div>
          )}
        </div>
      </SectionShell>
    </>
  );
}
