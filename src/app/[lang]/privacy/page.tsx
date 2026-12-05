import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { ConsentResetControl } from "@/components/embeds/consent-reset-control";
import { SectionShell } from "@/components/layout/section-shell";
import { privacyContent } from "@/content/privacy";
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
    title: dict.meta.privacyTitle,
    description: dict.meta.privacyDescription,
    alternates: buildAlternates(
      lang,
      routePath("it", "privacy"),
      routePath("de", "privacy"),
    ),
    openGraph: {
      locale: lang === "it"
        ? "it_CH"
        : "de_CH",
      title: dict.meta.privacyTitle,
      description: dict.meta.privacyDescription,
    },
  };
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

  const content = privacyContent[lang];

  return (
    <>
      <InnerHero title={content.title} lead={content.lead} />

      <SectionShell surface="paper">
        <div className="max-w-3xl space-y-12">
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

          <ConsentResetControl
            title={content.consentTitle}
            activeText={content.consentActiveText}
            inactiveText={content.consentInactiveText}
            revokeLabel={content.revokeLabel}
            enableLabel={content.enableLabel}
          />
        </div>
      </SectionShell>
    </>
  );
}
