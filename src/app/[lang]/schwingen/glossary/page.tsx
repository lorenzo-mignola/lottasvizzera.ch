import type { Metadata } from "next";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import {
  getGlossaryContent,
  getSchwingenPageContent,
} from "@/content/pages/schwingen/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { ChapterNav } from "@/features/schwingen/chapter-nav";
import { SchwingenGlossarySection } from "@/features/schwingen/schwingen-glossary-section";
import { buildSchwingenGlossaryJsonLd } from "@/features/schwingen/seo";
import {
  buildHomeBreadcrumbs,
  requireLocale,
  resolveLocale,
} from "@/lib/page-helpers";
import { allLocaleStaticParams, routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return allLocaleStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = await resolveLocale(params);
  if (!lang) {
    return {};
  }
  const glossary = getGlossaryContent(lang);
  const overview = getSchwingenPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: glossary.seoTitle,
    description: glossary.seoDescription,
    itPath: routePath("it", "schwingenGlossary"),
    dePath: routePath("de", "schwingenGlossary"),
    image: overview.meta.ogImage,
  });
}

export default async function SchwingenGlossaryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const glossary = getGlossaryContent(lang);
  const overview = getSchwingenPageContent(lang);
  const nav = getNavigationContent(lang);

  const schwingenPath = routePath(lang, "schwingen");
  const glossaryPath = routePath(lang, "schwingenGlossary");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.schwingen, path: schwingenPath },
    { name: glossary.shortTitle, path: glossaryPath },
  ]);
  const definedTermSetLd = buildSchwingenGlossaryJsonLd(lang, glossary);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={definedTermSetLd} />

      <InnerHero
        breadcrumb={(
          <PageBreadcrumb
            items={[
              {
                label: overview.coverLabel,
                href: schwingenPath,
              },
              { label: glossary.shortTitle },
            ]}
          />
        )}
        title={glossary.title}
        lead={glossary.intro}
      />

      <ChapterNav
        locale={lang}
        current="glossary"
        ariaLabel={overview.chaptersNavLabel}
        overviewLabel={overview.pager.backToOverview}
      />

      <SchwingenGlossarySection locale={lang} />
    </>
  );
}
