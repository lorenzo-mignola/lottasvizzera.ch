import type { Metadata } from "next";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { clubInfo } from "@/content/data/club";
import { getEventsPageContent } from "@/content/pages/events/get";
import { getFormsContent } from "@/content/shared/forms/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { EventsOfferSection } from "@/features/events/events-offer-section";
import { EventRequestForm } from "@/features/forms/event-request-form";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";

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
  const eventsPath = routePath(lang, "events");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.events, path: eventsPath },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
      />

      <EventsOfferSection content={content} locale={lang} />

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
