import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { partners } from "@/content/partners";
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
  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "home"),
      routePath("de", "home"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
    },
  };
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

  return (
    <>
      <HomeHero
        label={home.heroLabel}
        title={home.heroTitle}
        lead={home.heroLead}
        fact={home.heroFact}
        primaryCta={{
          label: home.heroPrimaryCta,
          href: routePath(lang, "schwingen"),
        }}
        secondaryCta={{
          label: home.heroSecondaryCta,
          href: routePath(lang, "training"),
        }}
        image={{
          src: "/images/site/azione-arena.webp",
          alt: home.heroImageAlt,
        }}
      />

      {/* Schermo 2: Lo sport (sand) */}
      <SectionShell surface="sand">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-6">
            <SectionHeader
              label={home.sportLabel}
              title={home.sportTitle}
              lead={home.sportLead}
            />

            <dl className="divide-y divide-border border-t border-b border-border">
              {home.sportHighlights.map(item => (
                <div key={item.title} className="space-y-1.5 py-5">
                  <dt className="font-serif text-xl text-foreground">
                    {item.title}
                  </dt>
                  <dd className="type-body text-muted-foreground">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <Button
                nativeButton={false}
                render={<Link href={routePath(lang, "schwingen")} />}
              >
                <span>{home.sportCta}</span>
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <PhotoFrame
              src="/images/site/mani-segatura.webp"
              alt={
                lang === "it"
                  ? "Mani ricoperte di segatura pronte per la presa"
                  : "Hände im Sägemehl bereit für den Griff"
              }
              ratio="3/2"
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
            <div className="grid grid-cols-2 gap-5">
              <PhotoFrame
                src="/images/site/giovani-azione.webp"
                alt={
                  lang === "it"
                    ? "Giovani lottatori in azione nella segatura"
                    : "Jungschwinger im Einsatz im Sägemehl"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 24vw, 50vw"
              />
              <PhotoFrame
                src="/images/site/rispetto-giovani.webp"
                alt={
                  lang === "it"
                    ? "Gesto di rispetto dopo un incontro fra giovani"
                    : "Sägemehl abwischen nach dem Gang"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 24vw, 50vw"
              />
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Schermo 3: Allenamenti (paper) */}
      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <PhotoFrame
              src="/images/site/palestra-proiezione.webp"
              alt={
                lang === "it"
                  ? "Proiezione in allenamento nella palestra ATLS di Sigirino"
                  : "Wurf im Training in der TKSV-Schwinghalle Sigirino"
              }
              ratio="3/2"
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
            <PhotoFrame
              src="/images/site/allenamento-giovani.webp"
              alt={
                lang === "it"
                  ? "Allenamento dei giovani lottatori nella segatura"
                  : "Nachwuchstraining im Sägemehl"
              }
              ratio="16/9"
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
          </div>

          <div className="space-y-8 lg:col-span-5">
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
                  <dt className="text-sm font-medium text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="text-base font-medium text-foreground sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <Button
                nativeButton={false}
                render={<Link href={routePath(lang, "training")} />}
              >
                <span>{home.trainingCta}</span>
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Schermo 4: Eventi e territorio (sand) */}
      <SectionShell surface="sand">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-7 lg:col-span-5">
            <SectionHeader
              label={home.eventsLabel}
              title={home.eventsTitle}
              lead={home.eventsLead}
            />

            <ul className="space-y-3 border-t border-border pt-6 text-base text-foreground/90">
              {home.eventsPoints.map(point => (
                <li key={point} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 bg-primary"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div>
              <Button
                nativeButton={false}
                render={<Link href={routePath(lang, "events")} />}
              >
                <span>{home.eventsCta}</span>
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PhotoFrame
              src="/images/site/tappetone.webp"
              alt={
                lang === "it"
                  ? "Il tappetone gonfiabile ATLS durante una dimostrazione pubblica"
                  : "Die aufblasbare TKSV-Schwingmatte bei einer öffentlichen Vorführung"
              }
              ratio="3/2"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
        </div>
      </SectionShell>

      {/* Schermo 5: L'associazione e i partner (paper) */}
      <SectionShell surface="paper">
        <div className="space-y-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <PhotoFrame
                src="/images/site/squadra.webp"
                alt={
                  lang === "it"
                    ? "Atleti e monitori dell’Associazione Ticinese di Lotta Svizzera"
                    : "Schwinger und Leiter des Tessiner Kantonal-Schwingerverbands"
                }
                ratio="3/2"
                sizes="(min-width: 1024px) 48vw, 100vw"
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeader
                label={home.clubLabel}
                title={home.clubTitle}
                lead={home.clubLead}
              />
              <p className="border-l-2 border-primary pl-4 text-base text-muted-foreground tabular-nums">
                {home.clubFactsSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href={routePath(lang, "association")} />}
                >
                  {home.clubAssociationLink}
                </Button>
                <Button
                  variant="secondary"
                  nativeButton={false}
                  render={<Link href={routePath(lang, "history")} />}
                >
                  <span>{home.clubHistoryLink}</span>
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6 border-t border-border pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="type-label text-muted-foreground">
                {home.clubPartnersHeading}
              </p>
              <Link
                href={routePath(lang, "partners")}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                <span>{home.clubPartnersLink}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {partners.map(partner => (
                <a
                  key={partner.id}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="m-card-link flex h-28 items-center justify-center border border-border bg-white p-5"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={200}
                    height={80}
                    className="max-h-16 w-auto object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
