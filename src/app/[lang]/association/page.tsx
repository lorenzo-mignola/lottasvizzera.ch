import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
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
import { committeeMembers, honourMembers } from "@/content/data/committee";
import { getAssociationPageContent } from "@/content/pages/association";
import { getNavigationContent } from "@/content/shared/navigation";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getAssociationPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "association"),
    dePath: routePath("de", "association"),
    image: content.meta.ogImage,
  });
}

export default async function AssociationPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getAssociationPageContent(lang);
  const nav = getNavigationContent(lang);

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.associationOverview,
      path: routePath(lang, "association"),
    },
  ]);

  const aboutPageLd = buildWebPageJsonLd({
    type: "AboutPage",
    locale: lang,
    name: content.meta.title,
    description: content.meta.description,
    path: routePath(lang, "association"),
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={aboutPageLd} />
      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
        actions={(
          <>
            <Button
              nativeButton={false}
              render={<Link href={routePath(lang, "membership")} />}
            >
              {nav.joinCta}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={routePath(lang, "history")} />}
            >
              <span>{content.historyCta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          </>
        )}
      />

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-6">
            {content.bodyParagraphs.map(paragraph => (
              <p key={paragraph} className="type-body max-w-[62ch] text-foreground/90">
                {paragraph}
              </p>
            ))}

            <p className="type-body max-w-[62ch] text-foreground/90">
              {content.milestonesSummary}
            </p>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-b border-border py-6 sm:grid-cols-4">
              {content.clubNumbers.map(item => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dd className="type-stat text-primary">{item.value}</dd>
                  <dt className="type-label text-muted-foreground">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div>
              <h2 className="type-h3 text-foreground">{content.teamHeading}</h2>
              <p className="mt-2 type-body max-w-[62ch] text-foreground/90">
                {content.teamBody}
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <PhotoFrame
              src={content.images.flag.src}
              alt={content.images.flag.alt}
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
            <PhotoFrame
              src={content.images.team.src}
              alt={content.images.team.alt}
              ratio="16/9"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="sand">
        <div className="space-y-10">
          <SectionHeader
            label={content.committeeLabel}
            title={content.committeeHeading}
            lead={content.committeeLead}
          />

          <div className="grid gap-5 md:grid-cols-2">
            {committeeMembers.map(member => (
              <CommitteeMemberCard
                key={member.id}
                member={member}
                locale={lang}
                writeViaClubLabel={content.writeViaClub}
              />
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell surface="paper">
        <div className="space-y-8">
          <SectionHeader title={content.honourHeading} />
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
