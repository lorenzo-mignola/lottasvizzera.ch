import type { Metadata } from "next";
import { InnerHero } from "@/components/editorial/page-hero";
import { PhotoFrame } from "@/components/editorial/photo-composition";
import { MembershipForm } from "@/components/forms/membership-form";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Card } from "@/components/ui/card";
import { clubInfo } from "@/content/data/club";
import { getMembershipPageContent } from "@/content/pages/membership";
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
  const content = getMembershipPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "membership"),
    dePath: routePath("de", "membership"),
    image: content.meta.ogImage,
  });
}

export default async function MembershipPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getMembershipPageContent(lang);
  const nav = getNavigationContent(lang);
  const formsCopy = getFormsContent(lang);

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.joinCta,
      path: routePath(lang, "membership"),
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

      <SectionShell surface="paper">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <PhotoFrame
              src={content.image.src}
              alt={content.image.alt}
              ratio="3/2"
              objectPosition="object-top"
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
            />

            <Card className="space-y-4 p-6">
              <h2 className="type-h3 text-foreground">
                {content.valueHeading}
              </h2>
              <p className="type-body text-foreground/90">
                {content.valueBody1}
              </p>
              <p className="type-body text-foreground/90">
                {content.valueBody2}
              </p>

              <div className="border-t border-border pt-4 text-base">
                <p className="type-label text-muted-foreground">
                  {content.contactLabel}
                </p>
                <p className="mt-1 font-medium text-foreground">
                  {content.contactRole}
                </p>
                <a
                  href={`mailto:${clubInfo.email}`}
                  className="text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  {clubInfo.email}
                </a>
              </div>

              <p className="border-t border-border pt-4 text-base text-foreground">
                {content.pdfHintPrefix}
                <a
                  href={clubInfo.membership.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {content.pdfLinkLabel}
                </a>
                {content.pdfHintSuffix}
              </p>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <MembershipForm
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
