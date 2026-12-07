import type { Metadata } from "next";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { EventRequestForm } from "@/components/forms/event-request-form";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { clubInfo } from "@/content/data/club";
import { getEventsPageContent } from "@/content/pages/events";
import { getFormsContent } from "@/content/shared/forms";
import { getNavigationContent } from "@/content/shared/navigation";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getEventsPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "events"),
    dePath: routePath("de", "events"),
    image: content.meta.ogImage,
  });
}

export default async function EventsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getEventsPageContent(lang);
  const nav = getNavigationContent(lang);
  const formsCopy = getFormsContent(lang);

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.events,
      path: routePath(lang, "events"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
      />

      <SectionShell surface="sand">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <h2 className="type-h2 text-foreground">
              {content.whatWeOfferHeading}
            </h2>
            <p className="type-body max-w-[62ch] text-foreground">
              {content.whatWeOfferBody}
            </p>

            <ul className="flex flex-col gap-3 border-t border-border pt-6 type-body text-foreground">
              {content.points.map(point => (
                <li key={point} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 bg-primary"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <PhotoFrame
              src={content.image.src}
              alt={content.image.alt}
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
            />

            <div className="border border-border bg-card p-6">
              <p className="type-label mb-4 text-muted-foreground">
                {content.specsHeading}
              </p>
              <dl className="divide-y divide-border">
                {clubInfo.matSpecs.map(spec => (
                  <div
                    key={spec.label.it}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-[0.9375rem] font-medium text-muted-foreground">
                      {spec.label[lang]}
                    </dt>
                    <dd className="type-body font-medium text-foreground sm:text-right">
                      {spec.value[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell id="richiesta" surface="paper">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              title={content.formHeading}
              lead={content.formIntro}
            />
          </div>
          <div className="lg:col-span-8">
            <EventRequestForm
              locale={lang}
              copy={formsCopy}
              clubEmail={clubInfo.email}
            />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
