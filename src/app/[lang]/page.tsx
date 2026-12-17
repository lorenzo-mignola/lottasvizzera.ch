import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { partners } from "@/content/data/partners";
import { getHomePageContent } from "@/content/pages/home/get";
import { getCommonContent } from "@/content/shared/common/get";
import { HomeClubSection } from "@/features/home/home-club-section";
import { HomeEventsSection } from "@/features/home/home-events-section";
import { HomeHero } from "@/features/home/home-hero";
import { HomeSportSection } from "@/features/home/home-sport-section";
import { HomeTrainingSection } from "@/features/home/home-training-section";
import { PartnerStrip } from "@/features/partners/partner-strip";
import { requireLocale, resolveLocale } from "@/lib/page-helpers";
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
  const { meta } = getHomePageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: meta.title,
    description: meta.description,
    itPath: routePath("it", "home"),
    dePath: routePath("de", "home"),
  });
}

export default async function HomePage({ params }: PageProps) {
  const lang = await requireLocale(params);
  const content = getHomePageContent(lang);
  const common = getCommonContent(lang);
  const trainingHref = routePath(lang, "training");
  const schwingenHref = routePath(lang, "schwingen");

  return (
    <>
      <HomeHero
        label={content.hero.label}
        title={content.hero.title}
        lead={content.hero.lead}
        fact={{ text: content.hero.fact, href: trainingHref }}
        primaryCta={{ label: content.hero.primaryCta, href: schwingenHref }}
        secondaryCta={{ label: content.hero.secondaryCta, href: `${trainingHref}#prova` }}
        image={content.hero.image}
      />
      <HomeSportSection sport={content.sport} schwingenHref={schwingenHref} />
      <HomeTrainingSection training={content.training} trainingHref={trainingHref} />
      <HomeClubSection club={content.club} associationHref={routePath(lang, "association")} historyHref={routePath(lang, "history")} />
      <HomeEventsSection events={content.events} eventsHref={routePath(lang, "events")} />
      <SectionShell surface="paper" spacing="compact">
        <div className="flex flex-col gap-8">
          <SectionHeader
            title={content.partners.heading}
            action={(
              <Link href={routePath(lang, "partners")} className="m-link inline-flex min-h-11 items-center text-base font-medium text-primary">
                <span>{content.partners.link}</span>
                <ArrowRight className="m-arrow size-4" aria-hidden="true" />
              </Link>
            )}
          />
          <PartnerStrip
            partners={partners}
            locale={lang}
            mainHeading={common.partners.mainSponsorsHeading}
            supportersHeading={common.partners.supportersHeading}
            visitLabel={common.partners.visitWebsite}
          />
        </div>
      </SectionShell>
    </>
  );
}
