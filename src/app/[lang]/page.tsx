import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeHero } from "@/components/editorial/page-hero";
import { PartnerStrip } from "@/components/editorial/partner-grid";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/club";
import { partners } from "@/content/partners";
import { getDictionary } from "@/content/ui";
import { routePath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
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
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    itPath: routePath("it", "home"),
    dePath: routePath("de", "home"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { home } = dict;
  const trainingHref = routePath(lang, "training");
  const trialMailto = `mailto:${clubInfo.email}?subject=${encodeURIComponent(dict.training.emailSubject)}`;

  return (
    <>
      <HomeHero
        label={home.heroLabel}
        motto={clubInfo.motto[lang]}
        title={home.heroTitle}
        lead={home.heroLead}
        fact={{
          text: home.heroFact,
          href: trainingHref,
        }}
        primaryCta={{
          label: home.heroPrimaryCta,
          href: routePath(lang, "schwingen"),
        }}
        secondaryCta={{
          label: home.heroSecondaryCta,
          href: trainingHref,
        }}
        image={{
          src: "/images/site/hero.webp",
          alt: home.heroImageAlt,
        }}
      />

      {/* Schermo 2: Lo sport (sand — pair fotografico + 3 pilastri) */}
      <SectionShell surface="sand">
        <div className="flex flex-col gap-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                label={home.sportLabel}
                title={home.sportTitle}
                lead={home.sportLead}
              />
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <Button
                nativeButton={false}
                render={<Link href={routePath(lang, "schwingen")} />}
              >
                <span>{home.sportCta}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-6">
            <PhotoFrame
              src="/images/site/giovani-azione.webp"
              alt={
                lang === "it"
                  ? "Giovani lottatori in azione nella segatura"
                  : "Jungschwinger im Einsatz im Sägemehl"
              }
              ratio="3/2"
              sizes="(min-width: 1024px) 48vw, 50vw"
            />
            <PhotoFrame
              src="/images/site/mani-segatura.webp"
              alt={
                lang === "it"
                  ? "Mani ricoperte di segatura pronte per la presa"
                  : "Hände im Sägemehl bereit für den Griff"
              }
              ratio="3/2"
              sizes="(min-width: 1024px) 48vw, 50vw"
            />
          </div>

          <dl className="grid border-t border-b border-border lg:grid-cols-3 lg:gap-10">
            {home.sportHighlights.map((item, idx) => (
              <div
                key={item.title}
                className={cn(
                  "flex flex-col gap-1.5 py-6",
                  idx < home.sportHighlights.length - 1 && "border-b border-border lg:border-b-0",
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
              label={home.trainingLabel}
              title={home.trainingTitle}
              lead={home.trainingLead}
            />

            <dl className="divide-y divide-border border-t border-b border-border">
              {home.trainingFacts.map(fact => (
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
                <span>{home.trainingCta}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<a href={trialMailto} />}
              >
                <Mail data-icon="inline-start" />
                <span>{home.trainingEmailCta}</span>
              </Button>
            </div>
          </div>

          <div className="lg:order-1 lg:col-span-7">
            <PhotoFrame
              src="/images/site/palestra-proiezione.webp"
              alt={
                lang === "it"
                  ? "Proiezione in allenamento nella palestra ATLS di Sigirino"
                  : "Wurf im Training in der TKSV-Schwinghalle Sigirino"
              }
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
              label={home.clubLabel}
              title={home.clubTitle}
              lead={home.clubLead}
              inverted
            />

            <div className="flex flex-wrap gap-3">
              <Button
                nativeButton={false}
                className="bg-card text-foreground hover:bg-secondary"
                render={<Link href={routePath(lang, "association")} />}
              >
                {home.clubAssociationLink}
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10"
                render={<Link href={routePath(lang, "history")} />}
              >
                <span>{home.clubHistoryLink}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PhotoFrame
              src="/images/site/squadra.webp"
              alt={
                lang === "it"
                  ? "Atleti e monitori dell’Associazione Ticinese di Lotta Svizzera"
                  : "Schwinger und Leiter des Tessiner Kantonal-Schwingerverbands"
              }
              ratio="3/2"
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
                label={home.eventsLabel}
                title={home.eventsTitle}
                lead={home.eventsLead}
              />
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <Button
                nativeButton={false}
                render={<Link href={routePath(lang, "events")} />}
              >
                <span>{home.eventsCta}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <PhotoFrame
            src="/images/site/tappetone.webp"
            alt={
              lang === "it"
                ? "Il tappetone gonfiabile ATLS durante una dimostrazione pubblica"
                : "Die aufblasbare TKSV-Schwingmatte bei einer öffentlichen Vorführung"
            }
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
                label={dict.partners.label}
                title={home.clubPartnersHeading}
              />
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href={routePath(lang, "partners")}
                className="m-link text-base font-medium text-primary"
              >
                <span>{home.clubPartnersLink}</span>
                <ArrowRight className="m-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <PartnerStrip
            partners={partners}
            locale={lang}
            mainHeading={dict.partners.mainSponsorsHeading}
            supportersHeading={dict.partners.supportersHeading}
            visitLabel={dict.partners.visitWebsite}
          />
        </div>
      </SectionShell>
    </>
  );
}
