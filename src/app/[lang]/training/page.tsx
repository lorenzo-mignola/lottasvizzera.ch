import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { LightboxImage } from "@/components/editorial/lightbox-image";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { ExternalFrame } from "@/components/embeds/external-frame";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { clubInfo } from "@/content/data/club";
import { getTrainingPageContent } from "@/content/pages/training";
import { getEmbedsContent } from "@/content/shared/embeds";
import { getNavigationContent } from "@/content/shared/navigation";
import { getSystemContent } from "@/content/shared/system";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderFaqAnswer(answer: string, email: string, phone: string) {
  if (!answer.includes(email) && (!phone || !answer.includes(phone))) {
    return answer;
  }

  const tokens = [email, phone].filter(Boolean).map(escapeRegExp);
  const pattern = new RegExp(`(${tokens.join("|")})`, "g");

  return answer.split(pattern).map((part) => {
    if (part === email) {
      return (
        <a
          key={part}
          href={`mailto:${email}`}
          className="text-primary underline underline-offset-4 hover:text-primary-hover"
        >
          {part}
        </a>
      );
    }
    if (phone && part === phone) {
      return (
        <a
          key={part}
          href={`tel:${phone.replace(/\s+/g, "")}`}
          className="text-primary underline underline-offset-4 tabular-nums hover:text-primary-hover"
        >
          {part}
        </a>
      );
    }
    return <span key={part}>{part}</span>;
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getTrainingPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "training"),
    dePath: routePath("de", "training"),
    image: content.meta.ogImage,
  });
}

export default async function TrainingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getTrainingPageContent(lang);
  const nav = getNavigationContent(lang);
  const embeds = getEmbedsContent(lang);
  const { closeLabel } = getSystemContent(lang);

  const trialMailto = `mailto:${clubInfo.email}?subject=${encodeURIComponent(content.emailSubject)}`;
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.training,
      path: routePath(lang, "training"),
    },
  ]);
  const faqLd = buildFaqJsonLd(content.faqs);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={faqLd} />

      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
        actions={(
          <>
            <Button nativeButton={false} render={<a href={trialMailto} />}>
              <Mail data-icon="inline-start" />
              <span>{content.emailCta}</span>
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={routePath(lang, "contacts")} />}
            >
              <span>{content.technicalContactLink}</span>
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
              {content.scheduleHeading}
            </h2>

            <dl className="divide-y divide-border border-t border-b border-border">
              {content.detailsRows.map(row => (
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
              {content.freeNote}
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <PhotoFrame
              src={content.gallery.featured.src}
              alt={content.gallery.featured.alt}
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {content.gallery.thumbnails.map(image => (
                <PhotoFrame
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  ratio="4/3"
                  sizes="(min-width: 1024px) 19vw, (min-width: 640px) 32vw, 100vw"
                />
              ))}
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
                {content.venueLabel}
              </p>
              <h2 className="type-display-moment text-foreground">
                {clubInfo.training.venue.shortHeadline}
              </h2>
              <h3 className="type-h3 text-foreground">
                {content.venueHeading}
              </h3>
              <p className="type-body max-w-[62ch] text-foreground">
                {content.venueBody}
              </p>
            </div>
            <div className="lg:col-span-5">
              <PhotoFrame
                src={content.venueImage.src}
                alt={content.venueImage.alt}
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
              title={content.accessHeading}
              lead={content.accessBody}
            />
            <p className="border-l-2 border-primary pl-4 type-body text-foreground">
              {content.parkingNote}
            </p>
          </div>
          <div className="lg:col-span-7">
            <LightboxImage
              src={content.accessImage.src}
              alt={content.accessImage.alt}
              title={content.accessHeading}
              enlargeLabel={content.accessEnlargeLabel}
              closeLabel={closeLabel}
            />
          </div>
        </div>
      </SectionShell>

      {/* Domande frequenti sulla prima prova (editorial 2-col layout + FAQPage JSON-LD) */}
      <SectionShell surface="paper">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <SectionHeader
              label={content.faqLabel}
              title={content.faqHeading}
              lead={content.faqLead}
            />
            <div>
              <Button nativeButton={false} render={<a href={trialMailto} />}>
                <Mail data-icon="inline-start" />
                <span>{content.emailCta}</span>
              </Button>
            </div>
          </div>

          <dl className="divide-y divide-border border-t border-b border-border lg:col-span-8">
            {content.faqs.map(faq => (
              <div key={faq.question} className="flex flex-col gap-2 py-6">
                <dt className="font-serif text-xl text-foreground sm:text-2xl">
                  {faq.question}
                </dt>
                <dd className="type-body max-w-[62ch] text-foreground">
                  {renderFaqAnswer(faq.answer, clubInfo.email, content.technicalLeadPhone)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionShell>
    </>
  );
}
