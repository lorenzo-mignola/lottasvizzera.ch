import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CommitteeMemberCard,
  HonourMemberCard,
} from "@/components/editorial/committee-member-card";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/club";
import { committeeMembers, honourMembers } from "@/content/committee";
import { getDictionary } from "@/content/ui";
import { routePath } from "@/lib/routes";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";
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
    title: dict.meta.associationTitle,
    description: dict.meta.associationDescription,
    itPath: routePath("it", "association"),
    dePath: routePath("de", "association"),
    image: {
      url: "/images/site/squadra.webp",
      alt:
        lang === "it"
          ? "Squadra e monitori dell'Associazione Ticinese di Lotta Svizzera"
          : "Mannschaft und Leiter des Tessiner Kantonal-Schwingerverbands",
    },
  });
}

export default async function AssociationPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { association } = dict;

  const clubNumbers = [
    {
      value: String(clubInfo.foundedYear),
      label: lang === "it"
        ? "Fondazione in Ticino"
        : "Gründung im Tessin",
    },
    {
      value: "60 m²",
      label: lang === "it"
        ? "Campo in segatura"
        : "Sägemehlplatz",
    },
    {
      value: String(clubInfo.stats.activeWrestlers + clubInfo.stats.youthWrestlers),
      label: lang === "it"
        ? "Lottatori attivi e giovani"
        : "Aktiv- und Jungschwinger",
    },
    {
      value: String(clubInfo.stats.passiveMembers),
      label: lang === "it"
        ? "Membri passivi"
        : "Passivmitglieder",
    },
  ];

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: dict.documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: dict.nav.associationOverview,
      path: routePath(lang, "association"),
    },
  ]);

  const aboutPageLd = buildWebPageJsonLd({
    type: "AboutPage",
    locale: lang,
    name: dict.meta.associationTitle,
    description: dict.meta.associationDescription,
    path: routePath(lang, "association"),
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={aboutPageLd} />
      <InnerHero
        label={association.label}
        title={association.title}
        lead={association.lead}
        actions={(
          <>
            <Button
              nativeButton={false}
              render={<Link href={routePath(lang, "membership")} />}
            >
              {dict.nav.joinCta}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={routePath(lang, "history")} />}
            >
              <span>{association.historyCta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          </>
        )}
      />

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-6">
            {association.bodyParagraphs.map(paragraph => (
              <p key={paragraph} className="type-body max-w-[62ch] text-foreground/90">
                {paragraph}
              </p>
            ))}

            <p className="type-body max-w-[62ch] text-foreground/90">
              {association.milestonesSummary}
            </p>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-b border-border py-6 sm:grid-cols-4">
              {clubNumbers.map(item => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dd className="type-stat text-primary">
                    {item.value}
                  </dd>
                  <dt className="type-label text-muted-foreground">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div>
              <h2 className="type-h3 text-foreground">
                {association.teamHeading}
              </h2>
              <p className="mt-2 type-body max-w-[62ch] text-foreground/90">
                {association.teamBody}
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <PhotoFrame
              src="/images/site/bandiera-atls.webp"
              alt={
                lang === "it"
                  ? "Bandiera dell’Associazione Ticinese di Lotta Svizzera"
                  : "Fahne des Tessiner Kantonal-Schwingerverbands"
              }
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
            <PhotoFrame
              src="/images/site/squadra.webp"
              alt={
                lang === "it"
                  ? "Il gruppo di giovani e attivi dell’ATLS"
                  : "Jung- und Aktivschwinger des TKSV"
              }
              ratio="16/9"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={association.committeeLabel}
            title={association.committeeHeading}
            lead={association.committeeLead}
          />

          <div className="grid gap-5 md:grid-cols-2">
            {committeeMembers.map(member => (
              <CommitteeMemberCard
                key={member.id}
                member={member}
                locale={lang}
                writeViaClubLabel={association.writeViaClub}
              />
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-8">
          <SectionHeader title={association.honourHeading} />
          <div className="grid gap-6 lg:grid-cols-2">
            {honourMembers.map(member => (
              <HonourMemberCard key={member.id} member={member} locale={lang} />
            ))}
          </div>
        </div>
      </SectionShell>
    </>
  );
}
