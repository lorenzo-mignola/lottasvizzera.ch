import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { HomeHero } from "@/components/editorial/page-hero";
import { PartnerStrip } from "@/components/editorial/partner-grid";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/data/club";
import { partners } from "@/content/data/partners";
import { getHomePageContent } from "@/content/pages/home";
import { getPartnersPageContent } from "@/content/pages/partners";
import { getTrainingPageContent } from "@/content/pages/training";
import { requireLocale, resolveLocale } from "@/lib/page-helpers";
import { routePath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getHomePageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "home"),
    dePath: routePath("de", "home"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getHomePageContent(lang);
  const partnersCopy = getPartnersPageContent(lang);
  const { emailSubject } = getTrainingPageContent(lang);

  const trainingHref = routePath(lang, "training");
  const trialMailto = `mailto:${clubInfo.email}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <>
      <HomeHero
        label={content.hero.label}
        motto={clubInfo.motto[lang]}
        title={content.hero.title}
        lead={content.hero.lead}
        fact={{
          text: content.hero.fact,
          href: trainingHref,
        }}
        primaryCta={{
          label: content.hero.primaryCta,
          href: routePath(lang, "schwingen"),
        }}
        secondaryCta={{
          label: content.hero.secondaryCta,
          href: trainingHref,
        }}
        image={content.hero.image}
      />

      {/* Schermo 2: Lo sport (sand — pair fotografico + 3 pilastri) */}
      <SectionShell surface="sand">
        <div className="flex flex-col gap-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                label={content.sport.label}
                title={content.sport.title}
                lead={content.sport.lead}
              />
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <Button
                nativeButton={false}
                render={<Link href={routePath(lang, "schwingen")} />}
              >
                <span>{content.sport.cta}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="grid gap-3 sm:gap-6 md:grid-cols-2">
            {content.sport.images.map(image => (
              <PhotoFrame
                key={image.src}
                src={image.src}
                alt={image.alt}
                ratio="3/2"
                sizes="(min-width: 1024px) 48vw, 50vw"
              />
            ))}
          </div>

          <dl className="grid border-t border-b border-border lg:grid-cols-3 lg:gap-10">
            {content.sport.highlights.map((item, idx) => (
              <div
                key={item.title}
                className={cn(
                  "flex flex-col gap-1.5 py-6",
                  idx < content.sport.highlights.length - 1 && "border-b border-border lg:border-b-0",
                )}
              >
                <dt className="font-serif text-xl text-foreground">
                  {item.title}
                </dt>
                <dd className="type-body text-foreground/90">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>

      {/* Schermo 3: Allenamenti (paper — split con testo prima su mobile) */}
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-7 lg:order-2 lg:col-span-5">
            <SectionHeader
              label={content.training.label}
              title={content.training.title}
              lead={content.training.lead}
            />

            <dl className="divide-y divide-border border-t border-b border-border">
              {content.training.facts.map(fact => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="text-[0.9375rem] font-medium text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="type-body font-medium text-foreground sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-3">
              <Button
                nativeButton={false}
                render={<Link href={trainingHref} />}
              >
                <span>{content.training.cta}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<a href={trialMailto} />}
              >
                <Mail data-icon="inline-start" />
                <span>{content.training.emailCta}</span>
              </Button>
            </div>
          </div>

          <div className="lg:order-1 lg:col-span-7">
            <PhotoFrame
              src={content.training.image.src}
              alt={content.training.image.alt}
              ratio="3/2"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
        </div>
      </SectionShell>

      {/* Schermo 4: L'associazione (fascia Brand unica — DESIGN.md) */}
      <SectionShell surface="brand" spacing="compact">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <SectionHeader
              label={content.club.label}
              title={content.club.title}
              lead={content.club.lead}
              inverted
            />

            <div className="flex flex-wrap gap-3">
              <Button
                nativeButton={false}
                className="bg-card text-foreground hover:bg-secondary"
                render={<Link href={routePath(lang, "association")} />}
              >
                {content.club.associationLink}
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10"
                render={<Link href={routePath(lang, "history")} />}
              >
                <span>{content.club.historyLink}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PhotoFrame
              src={content.club.image.src}
              alt={content.club.image.alt}
              ratio="4/3"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
        </div>
      </SectionShell>

      {/* Schermo 5: Eventi e territorio (sand — composizione ampia) */}
      <SectionShell surface="sand">
        <div className="flex flex-col gap-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                label={content.events.label}
                title={content.events.title}
                lead={content.events.lead}
              />
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <Button
                nativeButton={false}
                render={<Link href={routePath(lang, "events")} />}
              >
                <span>{content.events.cta}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <PhotoFrame
            src={content.events.image.src}
            alt={content.events.image.alt}
            ratio="16/9"
            sizes="(min-width: 1024px) 1280px, 100vw"
          />
        </div>
      </SectionShell>

      {/* Schermo 6: Partner e sponsor (paper — fascia leggera sopra il footer sand) */}
      <SectionShell surface="paper" spacing="compact">
        <div className="flex flex-col gap-8">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeader
                label={partnersCopy.label}
                title={content.partners.heading}
              />
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href={routePath(lang, "partners")}
                className="m-link text-base font-medium text-primary"
              >
                <span>{content.partners.link}</span>
                <ArrowRight className="m-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <PartnerStrip
            partners={partners}
            locale={lang}
            mainHeading={partnersCopy.mainSponsorsHeading}
            supportersHeading={partnersCopy.supportersHeading}
            visitLabel={partnersCopy.visitWebsite}
          />
        </div>
      </SectionShell>
    </>
  );
}
