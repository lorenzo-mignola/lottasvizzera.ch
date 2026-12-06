import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LightboxImage } from "@/components/editorial/lightbox-image";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { ExternalFrame } from "@/components/embeds/external-frame";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/club";
import { getDictionary } from "@/content/ui";
import { routePath } from "@/lib/routes";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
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
    title: dict.meta.trainingTitle,
    description: dict.meta.trainingDescription,
    itPath: routePath("it", "training"),
    dePath: routePath("de", "training"),
    image: {
      url: "/images/site/palestra-proiezione.webp",
      alt:
        lang === "it"
          ? "Allenamento di lotta svizzera nella palestra ATLS di Sigirino"
          : "Schwingtraining in der TKSV-Schwinghalle in Sigirino",
    },
  });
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

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: dict.documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: dict.nav.training,
      path: routePath(lang, "training"),
    },
  ]);

  const faqLd = buildFaqJsonLd(training.faqs);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={faqLd} />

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
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          </>
        )}
      />

      {/* Info pratiche + composizione fotografica palestra */}
      <SectionShell surface="sand">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <h2 className="type-h2 text-foreground">
              {training.scheduleHeading}
            </h2>

            <dl className="divide-y divide-border border-t border-b border-border">
              {training.detailsRows.map(row => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="text-[0.9375rem] font-medium text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="type-body font-medium text-foreground sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="border-l-2 border-primary pl-4 type-body text-foreground">
              {training.freeNote}
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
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
            <div className="grid gap-4 sm:grid-cols-3">
              <PhotoFrame
                src="/images/site/schwinghosen-rastrelliera.webp"
                alt={
                  lang === "it"
                    ? "Pantaloni da lotta svizzera a disposizione in palestra"
                    : "Schwinghosen bereit in der Schwinghalle"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 19vw, (min-width: 640px) 32vw, 100vw"
              />
              <PhotoFrame
                src="/images/site/prima-prova.webp"
                alt={
                  lang === "it"
                    ? "Giovani lottatori durante la prima prova nella segatura"
                    : "Jugendliche beim Schnuppertraining im Sägemehl"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 19vw, (min-width: 640px) 32vw, 100vw"
              />
              <PhotoFrame
                src="/images/site/allenamento-giovani.webp"
                alt={
                  lang === "it"
                    ? "Allenamento dei giovani lottatori nella segatura"
                    : "Nachwuchstraining im Sägemehl"
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 19vw, (min-width: 640px) 32vw, 100vw"
              />
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Momento tipografico + Sede CMFG Arena + Google Maps */}
      <SectionShell surface="paper">
        <div className="flex flex-col gap-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <p className="type-label text-muted-foreground">
                {training.venueLabel}
              </p>
              <h2 className="type-display-moment text-foreground">
                {clubInfo.training.venue.shortHeadline}
              </h2>
              <h3 className="type-h3 text-foreground">
                {training.venueHeading}
              </h3>
              <p className="type-body max-w-[62ch] text-foreground">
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

          <ExternalFrame
            iframeSrc={clubInfo.training.venue.googleMapsEmbedUrl}
            iframeTitle={clubInfo.training.venue.name}
            externalUrl={clubInfo.training.venue.googleMapsSearchUrl}
            externalLabel={embeds.mapsExternal}
            loadingLabel={embeds.mapsLoading}
            heightClass="h-[440px]"
          />
        </div>
      </SectionShell>

      {/* Piantina accesso e parcheggio con Lightbox */}
      <SectionShell surface="sand">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <SectionHeader
              title={training.accessHeading}
              lead={training.accessBody}
            />
            <p className="border-l-2 border-primary pl-4 type-body text-foreground">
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
              closeLabel={lang === "it"
                ? "Chiudi"
                : "Schliessen"}
            />
          </div>
        </div>
      </SectionShell>

      {/* Domande frequenti sulla prima prova (editorial 2-col layout + FAQPage JSON-LD) */}
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <SectionHeader
              label={training.faqLabel}
              title={training.faqHeading}
              lead={training.faqLead}
            />
            <div>
              <Button nativeButton={false} render={<a href={trialMailto} />}>
                <Mail data-icon="inline-start" />
                <span>{training.emailCta}</span>
              </Button>
            </div>
          </div>

          <dl className="divide-y divide-border border-t border-b border-border lg:col-span-8">
            {training.faqs.map(faq => (
              <div key={faq.question} className="flex flex-col gap-2 py-6">
                <dt className="font-serif text-xl text-foreground sm:text-2xl">
                  {faq.question}
                </dt>
                <dd className="type-body max-w-[62ch] text-foreground">
                  {faq.answer.includes(clubInfo.email)
                    ? faq.answer.split(/(info@lottasvizzera\.ch|\+41 77 419 29 81)/g).map((part) => {
                        if (part === clubInfo.email) {
                          return (
                            <a
                              key={part}
                              href={`mailto:${clubInfo.email}`}
                              className="text-primary underline underline-offset-4 hover:text-primary-hover"
                            >
                              {part}
                            </a>
                          );
                        }
                        if (part === "+41 77 419 29 81") {
                          return (
                            <a
                              key={part}
                              href="tel:+41774192981"
                              className="text-primary underline underline-offset-4 tabular-nums hover:text-primary-hover"
                            >
                              {part}
                            </a>
                          );
                        }
                        return <span key={part}>{part}</span>;
                      })
                    : faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>
    </>
  );
}
