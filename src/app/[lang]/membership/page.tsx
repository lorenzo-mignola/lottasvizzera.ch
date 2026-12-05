import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { MembershipForm } from "@/components/forms/membership-form";
import { SectionShell } from "@/components/layout/section-shell";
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
    title: dict.meta.membershipTitle,
    description: dict.meta.membershipDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "membership"),
      routePath("de", "membership"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.membershipTitle,
      description: dict.meta.membershipDescription,
    },
  };
}

export default async function MembershipPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const { membership } = dict;

  return (
    <>
      <InnerHero
        label={membership.label}
        title={membership.title}
        lead={membership.lead}
      />

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <PhotoFrame
              src="/images/site/amicizia.webp"
              alt={
                lang === "it"
                  ? "Comunità e amicizia nella palestra di lotta svizzera ATLS"
                  : "Gemeinschaft und Freundschaft im TKSV-Schwingkeller"
              }
              ratio="3/2"
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
            />

            <Card className="space-y-4 p-6">
              <h2 className="type-h3 text-foreground">
                {membership.valueHeading}
              </h2>
              <p className="type-body text-foreground/90">
                {membership.valueBody1}
              </p>
              <p className="type-body text-muted-foreground">
                {membership.valueBody2}
              </p>

              <div className="border-t border-border pt-4 text-sm">
                <p className="type-label text-muted-foreground">
                  {membership.contactLabel}
                </p>
                <p className="mt-1 font-medium text-foreground">
                  {membership.contactRole}
                </p>
                <a
                  href={`mailto:${clubInfo.email}`}
                  className="text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  {clubInfo.email}
                </a>
              </div>

              <p className="border-t border-border pt-4 text-sm text-muted-foreground">
                {membership.pdfHintPrefix}
                {" "}
                <a
                  href={clubInfo.membership.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  {membership.pdfLinkLabel}
                </a>
                {membership.pdfHintSuffix}
              </p>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <MembershipForm locale={lang} copy={dict.forms} />
          </div>
        </div>
      </SectionShell>
    </>
  );
}
