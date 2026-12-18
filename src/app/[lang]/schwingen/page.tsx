import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { InnerHero } from "@/components/shared/inner-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { getSchwingenPageContent } from "@/content/pages/schwingen/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { ChapterCardGrid } from "@/features/schwingen/chapter-card-grid";
import { ChapterNav } from "@/features/schwingen/chapter-nav";
import { SchwingenGlossaryCallout } from "@/features/schwingen/schwingen-glossary-callout";
import { buildSchwingenCollectionJsonLd } from "@/features/schwingen/seo";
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
  const content = getSchwingenPageContent(lang);
  return buildPageMetadata({
    locale: lang,
    title: content.meta.title,
    description: content.meta.description,
    itPath: routePath("it", "schwingen"),
    dePath: routePath("de", "schwingen"),
    image: content.meta.ogImage,
  });
}

export default async function SchwingenOverviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await requireLocale(params);
  const content = getSchwingenPageContent(lang);
  const nav = getNavigationContent(lang);

  const schwingenPath = routePath(lang, "schwingen");
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.schwingen, path: schwingenPath },
  ]);
  const collectionLd = buildSchwingenCollectionJsonLd(lang, content);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={collectionLd} />

      <InnerHero
        label={content.coverLabel}
        title={content.coverTitle}
        lead={content.coverLead}
        actions={(
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={routePath(lang, "history")} />}
          >
            <span>{content.ticinoLink}</span>
            <ArrowRight className="m-arrow" data-icon="inline-end" />
          </Button>
        )}
      />

      <ChapterNav
        locale={lang}
        ariaLabel={content.chaptersNavLabel}
        overviewLabel={content.pager.backToOverview}
      />

      <ChapterCardGrid locale={lang} openChapterLabel={content.openChapter} />

      <SchwingenGlossaryCallout locale={lang} />
    </>
  );
}
