import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LightboxImage } from "@/components/editorial/lightbox-image";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { ExternalEmbedConsent } from "@/components/embeds/external-embed-consent";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/club";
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
    title: dict.meta.trainingTitle,
    description: dict.meta.trainingDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "training"),
      routePath("de", "training"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.trainingTitle,
      description: dict.meta.trainingDescription,
    },
  };
}

export default async function TrainingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { training, embeds } = dict;
  const trialMailto = `mailto:${clubInfo.email}?subject=${encodeURIComponent(training.emailSubject)}`;

  return (
    <>
      <InnerHero
        label={training.label}
        title={training.title}
        lead={training.lead}
        actions={(
          <>
            <Button nativeButton={false} render={<a href={trialMailto} />}>
              <Mail data-icon="inline-start" />
              <span>{training.emailCta}</span>
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={routePath(lang, "contacts")} />}
            >
              <span>{training.technicalContactLink}</span>
              <ArrowRight data-icon="inline-end" />
            </Button>
          </>
        )}
      />

      {/* Info pratiche + composizione fotografica palestra */}
      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-5">
            <h2 className="type-h2 text-foreground">
              {training.scheduleHeading}
            </h2>

            <dl className="divide-y divide-border border-t border-b border-border">
              {training.detailsRows.map(row => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="text-sm font-medium text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="text-base font-medium text-foreground sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="border-l-2 border-primary pl-4 text-base text-foreground/90">
              {training.freeNote}
            </p>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <PhotoFrame
              src="/images/site/palestra-proiezione.webp"
              alt={
                lang === "it"
                  ? "Allenamento nella segatura alla palestra ATLS di Sigirino"
                  : "Training im Sägemehl in der TKSV-Schwinghalle Sigirino"
              }
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <PhotoFrame
                src="/images/site/schwinghosen-rastrelliera.webp"
                alt={
                  lang === "it"
                    ? "Pantaloni da lotta svizzera a disposizione in palestra"
                    : "Schwinghosen bereit in der Schwinghalle"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 28vw, 50vw"
              />
              <PhotoFrame
                src="/images/site/prima-prova.webp"
                alt={
                  lang === "it"
                    ? "Giovani lottatori durante la prima prova nella segatura"
                    : "Jugendliche beim Schnuppertraining im Sägemehl"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 28vw, 50vw"
              />
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Momento tipografico + Sede CMFG Arena + Google Maps opt-in */}
      <SectionShell surface="sand">
        <div className="space-y-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <p className="type-label text-muted-foreground">
                {training.venueLabel}
              </p>
              <p className="type-display-moment text-foreground">
                {clubInfo.training.venue.shortHeadline}
              </p>
              <h2 className="type-h3 text-foreground">
                {training.venueHeading}
              </h2>
              <p className="type-body max-w-2xl text-muted-foreground">
                {training.venueBody}
              </p>
            </div>
            <div className="lg:col-span-5">
              <PhotoFrame
                src="/images/site/palestra.webp"
                alt={
                  lang === "it"
                    ? "Interno della palestra ATLS alla CMFG Arena di Sigirino"
                    : "Innenansicht der TKSV-Schwinghalle in der CMFG Arena Sigirino"
                }
                ratio="3/2"
              />
            </div>
          </div>

          <ExternalEmbedConsent
            locale={lang}
            provider="maps"
            iframeSrc={clubInfo.training.venue.googleMapsEmbedUrl}
            iframeTitle={clubInfo.training.venue.name}
            externalUrl={clubInfo.training.venue.googleMapsSearchUrl}
            title={embeds.mapsTitle}
            description={embeds.mapsDescription}
            acceptLabel={embeds.mapsAccept}
            externalLabel={embeds.mapsExternal}
            privacyNotePrefix={embeds.privacyNotePrefix}
            privacyLinkLabel={embeds.privacyLink}
            heightClass="h-[420px]"
          />
        </div>
      </SectionShell>

      {/* Piantina accesso e parcheggio con Lightbox */}
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <SectionHeader
              title={training.accessHeading}
              lead={training.accessBody}
            />
            <p className="border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">
              {training.parkingNote}
            </p>
          </div>
          <div className="lg:col-span-7">
            <LightboxImage
              src="/images/site/come-arrivare.webp"
              alt={
                lang === "it"
                  ? "Piantina di accesso e parcheggio alla CMFG Arena di Sigirino"
                  : "Zufahrts- und Parkplan der CMFG Arena in Sigirino"
              }
              title={training.accessHeading}
              enlargeLabel={training.accessEnlargeLabel}
            />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
