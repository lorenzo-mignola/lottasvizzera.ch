import type { Metadata } from "next";
import type { ChapterKey } from "@/lib/routes";
import type { Locale } from "@/types/locale";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero } from "@/components/editorial/page-hero";
import { SectionShell } from "@/components/layout/section-shell";
import { ChapterNav } from "@/components/schwingen/chapter-nav";
import { ChapterPager } from "@/components/schwingen/chapter-pager";
import { chapterComponents, chapterIntros } from "@/components/schwingen/chapters";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getSchwingenPageContent } from "@/content/pages/schwingen";
import { getChapterMeta } from "@/content/pages/schwingen/chapters";
import { getNavigationContent } from "@/content/shared/navigation";
import { buildHomeBreadcrumbs } from "@/lib/page-helpers";
import {
  chapterKeys,
  chapterPath,
  getChapterKeyFromSlug,
  routePath,
} from "@/lib/routes";
import { buildArticleJsonLd, buildPageMetadata } from "@/lib/seo";
import { isLocale, locales } from "@/types/locale";

export function generateStaticParams() {
  const result: Array<{ lang: Locale; chapter: ChapterKey }> = [];
  for (const lang of locales) {
    for (const chapter of chapterKeys) {
      result.push({ lang, chapter });
    }
  }
  return result;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; chapter: string }>;
}): Promise<Metadata> {
  const { lang, chapter } = await params;
  if (!isLocale(lang)) {
    return {};
  }
  const key = getChapterKeyFromSlug(lang, chapter);
  if (!key) {
    return {};
  }
  const meta = getChapterMeta(key);
  if (!meta) {
    return {};
  }
  return buildPageMetadata({
    locale: lang,
    title: meta.seoTitle[lang],
    description: meta.seoDescription[lang],
    itPath: chapterPath("it", key),
    dePath: chapterPath("de", key),
    type: "article",
    image: {
      url: meta.coverImage,
      alt: meta.coverAlt[lang],
    },
  });
}

export default async function SchwingenChapterPage({
  params,
}: {
  params: Promise<{ lang: string; chapter: string }>;
}) {
  const { lang, chapter } = await params;
  if (!isLocale(lang)) {
    notFound();
  }

  const key = getChapterKeyFromSlug(lang, chapter);
  if (!key) {
    notFound();
  }

  const meta = getChapterMeta(key);
  if (!meta) {
    notFound();
  }

  const content = getSchwingenPageContent(lang);
  const nav = getNavigationContent(lang);
  const ChapterContent = chapterComponents[key];

  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    {
      name: nav.schwingen,
      path: routePath(lang, "schwingen"),
    },
    {
      name: meta.title[lang],
      path: chapterPath(lang, key),
    },
  ]);

  const articleLd = buildArticleJsonLd({
    locale: lang,
    title: meta.seoTitle[lang].replace(/\s*·\s*(?:ATLS|TKSV)$/, ""),
    description: meta.seoDescription[lang],
    path: chapterPath(lang, key),
    image: meta.coverImage,
    section: content.coverLabel,
  });

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={articleLd} />

      <InnerHero
        label={content.coverLabel}
        title={meta.title[lang]}
        subtitle={meta.subtitle[lang]}
        lead={chapterIntros[key][lang]}
      />

      <ChapterNav
        locale={lang}
        current={key}
        ariaLabel={content.chaptersNavLabel}
        overviewLabel={content.pager.backToOverview}
      />

      <ChapterContent locale={lang} />

      <SectionShell surface="brand" spacing="compact">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2 lg:col-span-8">
            <h2 className="type-h3 text-primary-foreground">
              {content.chapterCtaTitle}
            </h2>
            <p className="type-body max-w-2xl text-primary-foreground/90">
              {content.chapterCtaBody}
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Button
              nativeButton={false}
              className="bg-card text-foreground hover:bg-secondary"
              render={<Link href={routePath(lang, "training")} />}
            >
              <span>{content.chapterCtaAction}</span>
              <ArrowRight className="m-arrow" data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </SectionShell>

      <ChapterPager locale={lang} current={key} labels={content.pager} />
    </>
  );
}
