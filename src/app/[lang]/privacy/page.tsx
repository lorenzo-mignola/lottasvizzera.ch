import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { SectionShell } from "@/components/layout/section-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { privacyContent } from "@/content/privacy";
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
    title: dict.meta.privacyTitle,
    description: dict.meta.privacyDescription,
    itPath: routePath("it", "privacy"),
    dePath: routePath("de", "privacy"),
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const content = privacyContent[lang];

  const breadcrumbLd = buildBreadcrumbJsonLd([
    {
      name: dict.documents.breadcrumbHome,
      path: routePath(lang, "home"),
    },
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
        <div className="max-w-[62ch] space-y-12">
          {content.sections.map(section => (
            <section key={section.heading} className="space-y-4">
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
