import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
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
import { chapterPath, routePath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";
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

  const heroFacts = [
    {
      label: lang === "it"
        ? "Allenamenti"
        : "Training",
      value: `${clubInfo.training.day[lang]}, ${clubInfo.training.time}`,
      href: trainingHref,
    },
    {
      label: lang === "it"
        ? "Palestra dedicata"
        : "Schwinghalle",
      value: `${clubInfo.training.venue.name}, ${clubInfo.training.venue.shortHeadline}`,
      href: trainingHref,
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

  const trialMailto = `mailto:${clubInfo.email}?subject=${encodeURIComponent(dict.training.emailSubject)}`;

  return (
    <>
      <HomeHero
        label={home.heroLabel}
        motto={clubInfo.motto[lang]}
        title={home.heroTitle}
        lead={home.heroLead}
        facts={heroFacts}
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

      {/* Schermo 2: Lo sport (sand) */}
      <SectionShell surface="sand">
        <div className="space-y-14">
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
                    <dd className="type-body text-foreground/90">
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
                  <ArrowRight className="m-arrow" data-icon="inline-end" />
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

          <div className="space-y-5 border-t border-border pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="type-label text-muted-foreground">
                {dict.schwingen.chaptersNavLabel}
              </p>
              <Link
                href={routePath(lang, "schwingen")}
                className="m-link text-base font-medium text-primary"
              >
                <span>{dict.schwingen.backToOverview}</span>
                <ArrowRight className="m-arrow size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {schwingenChapters.map(chapter => (
                <Link
                  key={chapter.key}
                  href={chapterPath(lang, chapter.key)}
                  className="m-card-link group flex flex-col justify-between gap-3 border border-border bg-card p-5"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl leading-snug text-foreground group-hover:text-primary">
                      {chapter.title[lang]}
                    </h3>
                    <p className="type-body text-foreground/85">
                      {chapter.subtitle[lang]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    <span>{dict.schwingen.openChapter}</span>
                    <ArrowRight className="m-arrow size-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Fascia Brand unica (DESIGN.md): invito diretto alla prova gratuita */}
      <SectionShell surface="brand" spacing="compact">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <p className="type-label text-primary-foreground/80">
              {home.bannerLabel}
            </p>
            <h2 className="type-h2 text-primary-foreground">
              {home.bannerTitle}
            </h2>
            <p className="type-lead max-w-[62ch] text-primary-foreground/90">
              {home.bannerBody}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button
              nativeButton={false}
              className="bg-card text-foreground hover:bg-secondary"
              render={<Link href={trainingHref} />}
            >
              <span>{home.bannerCta}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10"
              render={<a href={trialMailto} />}
            >
              <Mail data-icon="inline-start" />
              <span>{home.bannerSecondaryCta}</span>
            </Button>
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
                  <dt className="text-[0.9375rem] font-medium text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="type-body font-medium text-foreground tabular-nums sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <Button
                nativeButton={false}
                render={<Link href={trainingHref} />}
              >
                <span>{home.trainingCta}</span>
                <ArrowRight className="m-arrow" data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Schermo 4: L'associazione e i partner (sand) */}
      <SectionShell surface="sand">
        <div className="space-y-14">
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

              <p className="type-body max-w-[62ch] text-foreground/90">
                {home.clubFactsSummary}
              </p>

              <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-b border-border py-6 sm:grid-cols-4">
                {clubNumbers.map(item => (
                  <div key={item.label} className="space-y-1">
                    <dd className="type-stat text-primary">
                      {item.value}
                    </dd>
                    <dt className="type-label text-muted-foreground">
                      {item.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  nativeButton={false}
                  render={<Link href={routePath(lang, "association")} />}
                >
                  {home.clubAssociationLink}
                </Button>
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href={routePath(lang, "history")} />}
                >
                  <span>{home.clubHistoryLink}</span>
                  <ArrowRight className="m-arrow" data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6 border-t border-border pt-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="type-label text-muted-foreground">
                {home.clubPartnersHeading}
              </h2>
              <Link
                href={routePath(lang, "partners")}
                className="m-link text-base font-medium text-primary"
              >
                <span>{home.clubPartnersLink}</span>
                <ArrowRight className="m-arrow size-4" aria-hidden="true" />
              </Link>
            </div>

            <PartnerGrid
              partners={partners}
              locale={lang}
              mainHeading={dict.partners.mainSponsorsHeading}
              supportersHeading={dict.partners.supportersHeading}
              visitLabel={dict.partners.visitWebsite}
              headingAs="h3"
            />
          </div>
        </div>
      </SectionShell>

      {/* Schermo 5: Eventi e territorio (paper — composizione editoriale ampia) */}
      <SectionShell surface="paper">
        <div className="space-y-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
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

          <div className="grid gap-10 border-t border-border pt-8 lg:grid-cols-12 lg:items-start">
            <ul className="space-y-3 type-body text-foreground/90 lg:col-span-6">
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

            <dl className="grid grid-cols-3 gap-6 border-t border-border pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              {clubInfo.matSpecs.slice(0, 3).map(spec => (
                <div key={spec.label.it} className="space-y-1">
                  <dd className="type-stat text-primary">
                    {spec.value[lang]}
                  </dd>
                  <dt className="type-label text-muted-foreground">
                    {spec.label[lang]}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
