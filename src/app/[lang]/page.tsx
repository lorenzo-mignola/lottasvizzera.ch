import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeHero } from "@/components/editorial/page-hero";
import { PartnerGrid } from "@/components/editorial/partner-grid";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/club";
import { partners } from "@/content/partners";
import { schwingenChapters } from "@/content/schwingen/chapters";
import { getDictionary } from "@/content/ui";
import { buildAlternates, chapterPath, routePath } from "@/lib/routes";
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

  const heroFacts = [
    {
      label: lang === "it"
        ? "Allenamenti"
        : "Training",
      value: `${clubInfo.training.day[lang]}, ${clubInfo.training.time}`,
    },
    {
      label: lang === "it"
        ? "Palestra dedicata"
        : "Schwinghalle",
      value: `${clubInfo.training.venue.name}, ${clubInfo.training.venue.shortHeadline}`,
    },
    {
      label: lang === "it"
        ? "Accesso"
        : "Teilnahme",
      value:
        lang === "it"
          ? "Gratuito · Giovani 8–15 e attivi 16+"
          : "Kostenlos · Jugend 8–15 & Aktive 16+",
    },
  ];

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

  return (
    <>
      <HomeHero
        label={home.heroLabel}
        title={home.heroTitle}
        lead={home.heroLead}
        facts={heroFacts}
        primaryCta={{
          label: home.heroPrimaryCta,
          href: routePath(lang, "schwingen"),
        }}
        secondaryCta={{
          label: home.heroSecondaryCta,
          href: routePath(lang, "training"),
        }}
        image={{
          src: "/images/site/hero.webp",
          alt: home.heroImageAlt,
        }}
      />

      {/* Schermo 2: Lo sport (sand) */}
      <SectionShell surface="sand">
        <div className="space-y-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-7 lg:col-span-6">
              <SectionHeader
                label={home.sportLabel}
                title={home.sportTitle}
                lead={home.sportLead}
              />

              <dl className="divide-y divide-border border-t border-b border-border">
                {home.sportHighlights.map(item => (
                  <div key={item.title} className="space-y-1 py-4">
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

            <div className="space-y-4 lg:col-span-6">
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
              <div className="grid grid-cols-2 gap-4">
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

          <div className="grid gap-3 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-6">
            {schwingenChapters.map(chapter => (
              <Link
                key={chapter.key}
                href={chapterPath(lang, chapter.key)}
                className="m-card-link group flex flex-col justify-between gap-2 border border-border bg-card p-4"
              >
                <span className="type-label text-primary tabular-nums">
                  {String(chapter.order).padStart(2, "0")}
                </span>
                <span className="font-serif text-lg leading-snug text-foreground group-hover:text-primary">
                  {chapter.title[lang]}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </SectionShell>

      {/* Schermo 3: Allenamenti (paper) */}
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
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
            <div className="grid gap-4 sm:grid-cols-2">
              <PhotoFrame
                src="/images/site/palestra.webp"
                alt={
                  lang === "it"
                    ? "Palestra ATLS alla CMFG Arena di Sigirino"
                    : "TKSV-Schwinghalle in der CMFG Arena Sigirino"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 28vw, 50vw"
              />
              <PhotoFrame
                src="/images/site/allenamento-giovani.webp"
                alt={
                  lang === "it"
                    ? "Allenamento dei giovani lottatori nella segatura"
                    : "Nachwuchstraining im Sägemehl"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 28vw, 50vw"
              />
            </div>
          </div>

          <div className="space-y-7 lg:col-span-5">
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
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-7 lg:col-span-5">
            <SectionHeader
              label={home.eventsLabel}
              title={home.eventsTitle}
              lead={home.eventsLead}
            />

            <ul className="space-y-3 border-t border-border pt-5 text-base text-foreground/90">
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

            <dl className="grid grid-cols-3 gap-3 border-t border-border pt-5">
              {clubInfo.matSpecs.slice(0, 3).map(spec => (
                <div key={spec.label.it} className="border border-border bg-card p-3.5">
                  <dd className="font-serif text-2xl text-primary tabular-nums">
                    {spec.value[lang]}
                  </dd>
                  <dt className="mt-1 text-[13px] leading-snug text-muted-foreground">
                    {spec.label[lang]}
                  </dt>
                </div>
              ))}
            </dl>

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
        <div className="space-y-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="grid gap-4 sm:grid-cols-12 lg:col-span-6">
              <div className="sm:col-span-12">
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
              <div className="sm:col-span-6">
                <PhotoFrame
                  src="/images/site/bandiera-atls.webp"
                  alt={
                    lang === "it"
                      ? "Bandiera dell’Associazione Ticinese di Lotta Svizzera"
                      : "Fahne des Tessiner Kantonal-Schwingerverbands"
                  }
                  ratio="4/3"
                  sizes="(min-width: 1024px) 24vw, 50vw"
                />
              </div>
              <div className="sm:col-span-6">
                <PhotoFrame
                  src="/images/site/amicizia.webp"
                  alt={
                    lang === "it"
                      ? "Spirito di squadra e amicizia in ATLS"
                      : "Teamgeist und Freundschaft beim TKSV"
                  }
                  ratio="4/3"
                  sizes="(min-width: 1024px) 24vw, 50vw"
                />
              </div>
            </div>

            <div className="space-y-7 lg:col-span-6">
              <SectionHeader
                label={home.clubLabel}
                title={home.clubTitle}
                lead={home.clubLead}
              />

              <dl className="grid grid-cols-2 gap-4">
                {clubNumbers.map(item => (
                  <div
                    key={item.label}
                    className="border border-border bg-card p-5"
                  >
                    <dd className="font-serif text-3xl text-primary tabular-nums">
                      {item.value}
                    </dd>
                    <dt className="mt-1 text-sm text-muted-foreground">
                      {item.label}
                    </dt>
                  </div>
                ))}
              </dl>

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

          <div className="space-y-6 border-t border-border pt-10">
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

            <PartnerGrid
              partners={partners}
              locale={lang}
              mainHeading={dict.partners.mainSponsorsHeading}
              supportersHeading={dict.partners.supportersHeading}
              visitLabel={dict.partners.visitWebsite}
            />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
