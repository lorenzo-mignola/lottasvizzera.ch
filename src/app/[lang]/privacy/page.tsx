import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/layout/section-shell";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { getPrivacyPageContent } from "@/content/pages/privacy/get";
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
  const content = getPrivacyPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "privacy"),
    dePath: routePath("de", "privacy"),
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getPrivacyPageContent(lang);

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: content.title,
      path: routePath(lang, "privacy"),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <InnerHero title={content.title} lead={content.lead} />

      <SectionShell surface="paper">
        <div className="max-w-[62ch] flex flex-col gap-12">
          {content.sections.map(section => (
            <section key={section.heading} className="flex flex-col gap-4">
              <h2 className="type-h2 text-foreground">{section.heading}</h2>
              {section.paragraphs.map(paragraph => (
                <p key={paragraph} className="type-body text-foreground/90">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <div>
            <a
              href={content.googlePrivacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-base font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              <span>{content.googlePrivacyLabel}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
