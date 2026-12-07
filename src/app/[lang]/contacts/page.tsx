import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { clubInfo } from "@/content/data/club";
import { getContactsPageContent } from "@/content/pages/contacts";
import { getNavigationContent } from "@/content/shared/navigation";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { routePath } from "@/lib/routes";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const content = getContactsPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "contacts"),
    dePath: routePath("de", "contacts"),
    image: content.meta.ogImage,
  });
}

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getContactsPageContent(lang);
  const nav = getNavigationContent(lang);

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.contacts,
      path: routePath(lang, "contacts"),
    },
  ]);

  const contactPageLd = buildWebPageJsonLd({
    type: "ContactPage",
    locale: lang,
    name: content.meta.title,
    description: content.meta.description,
    path: routePath(lang, "contacts"),
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={contactPageLd} />
      <InnerHero
        label={content.label}
        title={content.title}
        lead={content.lead}
      />

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-6">
            <Card className="space-y-2 p-6 sm:p-8">
              <p className="type-label text-muted-foreground">
                {content.directEmailLabel}
              </p>
              <a
                href={`mailto:${clubInfo.email}`}
                className="inline-block font-serif text-2xl text-primary underline underline-offset-4 hover:text-primary/80 sm:text-3xl"
              >
                {clubInfo.email}
              </a>
            </Card>

            <div className="space-y-4">
              <h2 className="type-h2 text-foreground">
                {content.referentsHeading}
              </h2>

              <dl className="divide-y divide-border border-t border-b border-border">
                {content.referents.map(ref => (
                  <div key={ref.topic} className="flex flex-col gap-1.5 py-4">
                    <dt className="type-label text-muted-foreground">
                      {ref.topic}
                    </dt>
                    <dd className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-serif text-xl text-foreground">
                          {ref.person}
                        </span>
                        <span className="type-small text-muted-foreground">
                          {ref.role}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:justify-end">
                        <a
                          href={ref.emailHref}
                          className="text-base font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                        >
                          {ref.email}
                        </a>
                        {ref.phone && (
                          <a
                            href={`tel:${ref.phone.replace(/\s+/g, "")}`}
                            className="text-base text-foreground underline decoration-foreground/30 underline-offset-4 tabular-nums hover:text-primary hover:decoration-primary"
                          >
                            {ref.phone}
                          </a>
                        )}
                      </div>
                    </dd>
                  </div>
                ))}
              </dl>

              <div>
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href={routePath(lang, "association")} />}
                >
                  <span>{content.allCommitteeCta}</span>
                  <ArrowRight className="m-arrow" data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <PhotoFrame
              src={content.image.src}
              alt={content.image.alt}
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="flex flex-col justify-between gap-4 p-6">
                <div className="space-y-1.5">
                  <p className="type-label text-muted-foreground">
                    {content.venueHeading}
                  </p>
                  <p className="font-serif text-xl text-foreground">
                    {clubInfo.training.venue.name}
                  </p>
                  <p className="text-base text-foreground/90">
                    {clubInfo.training.venue.street}
                    <br />
                    {clubInfo.training.venue.city}
                  </p>
                </div>
                <Link
                  href={routePath(lang, "training")}
                  className="inline-flex items-center gap-1.5 text-base font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>{content.venueCta}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Card>

              <Card className="flex flex-col justify-between gap-4 p-6">
                <div className="space-y-1.5">
                  <p className="type-label text-muted-foreground">
                    {content.socialHeading}
                  </p>
                  <p className="font-serif text-xl text-foreground">
                    {clubInfo.instagramHandle}
                  </p>
                </div>
                <a
                  href={clubInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>{content.instagramCta}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </Card>
            </div>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
