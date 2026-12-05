import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
    title: dict.meta.contactsTitle,
    description: dict.meta.contactsDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "contacts"),
      routePath("de", "contacts"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.contactsTitle,
      description: dict.meta.contactsDescription,
    },
  };
}

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { contacts } = dict;

  return (
    <>
      <InnerHero
        label={contacts.label}
        title={contacts.title}
        lead={contacts.lead}
      />

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-6">
            <Card className="space-y-2 p-6 sm:p-8">
              <p className="type-label text-muted-foreground">
                {contacts.directEmailLabel}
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
                {contacts.referentsHeading}
              </h2>

              <dl className="divide-y divide-border border-t border-b border-border">
                {contacts.referents.map(ref => (
                  <div key={ref.topic} className="space-y-1 py-4">
                    <dt className="type-label text-muted-foreground">
                      {ref.topic}
                    </dt>
                    <dd className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-serif text-xl text-foreground">
                        {ref.person}
                      </span>
                      <a
                        href={ref.href}
                        className="text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      >
                        {ref.detail}
                      </a>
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
                  <span>{contacts.allCommitteeCta}</span>
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <PhotoFrame
              src="/images/site/stretta-di-mano.webp"
              alt={
                lang === "it"
                  ? "Stretta di mano fra due lottatori prima dell’incontro"
                  : "Handschlag zweier Schwinger vor dem Gang"
              }
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="flex flex-col justify-between gap-4 p-6">
                <div className="space-y-1.5">
                  <p className="type-label text-muted-foreground">
                    {contacts.venueHeading}
                  </p>
                  <p className="font-serif text-xl text-foreground">
                    {clubInfo.training.venue.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {clubInfo.training.venue.street}
                    <br />
                    {clubInfo.training.venue.city}
                  </p>
                </div>
                <Link
                  href={routePath(lang, "training")}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>{contacts.venueCta}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Card>

              <Card className="flex flex-col justify-between gap-4 p-6">
                <div className="space-y-1.5">
                  <p className="type-label text-muted-foreground">
                    {contacts.socialHeading}
                  </p>
                  <p className="font-serif text-xl text-foreground">
                    {clubInfo.instagramHandle}
                  </p>
                </div>
                <a
                  href={clubInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  <span>{contacts.instagramCta}</span>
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
