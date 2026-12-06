import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { EventRequestForm } from "@/components/forms/event-request-form";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { clubInfo } from "@/content/club";
import { getDictionary } from "@/content/ui";
import { routePath } from "@/lib/routes";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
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
    title: dict.meta.eventsTitle,
    description: dict.meta.eventsDescription,
    itPath: routePath("it", "events"),
    dePath: routePath("de", "events"),
    image: {
      url: "/images/site/tappetone.webp",
      alt:
        lang === "it"
          ? "Tappetone gonfiabile ATLS durante un evento dimostrativo di lotta svizzera"
          : "Aufblasbare TKSV-Schwingmatte bei einer Schwingvorführung",
    },
  });
}

export default async function EventsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { events } = dict;

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: dict.documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
    {
      name: dict.nav.events,
      path: routePath(lang, "events"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero
        label={events.label}
        title={events.title}
        lead={events.lead}
      />

      <SectionShell surface="sand">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <h2 className="type-h2 text-foreground">
              {events.whatWeOfferHeading}
            </h2>
            <p className="type-body max-w-[62ch] text-foreground">
              {events.whatWeOfferBody}
            </p>

            <ul className="flex flex-col gap-3 border-t border-border pt-6 type-body text-foreground">
              {events.points.map(point => (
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
              src="/images/site/tappetone.webp"
              alt={
                lang === "it"
                  ? "Tappetone gonfiabile ATLS in uso durante un evento pubblico"
                  : "Aufblasbare TKSV-Schwingmatte bei einer Veranstaltung"
              }
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
            />

            <div className="border border-border bg-card p-6">
              <p className="type-label mb-4 text-muted-foreground">
                {events.specsHeading}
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
              title={events.formHeading}
              lead={events.formIntro}
            />
          </div>
          <div className="lg:col-span-8">
            <EventRequestForm locale={lang} copy={dict.forms} />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
