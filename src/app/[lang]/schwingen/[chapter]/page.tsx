import type { Metadata } from "next";
import type { ChapterKey } from "@/lib/routes/definitions";
import type { Locale } from "@/types/locale";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/shared/json-ld";
import { getSchwingenPageContent } from "@/content/pages/schwingen/get";
import { getNavigationContent } from "@/content/shared/navigation/get";
import { ChapterPageView } from "@/features/schwingen/chapter-page-view";
import {
  buildSchwingenChapterArticleJsonLd,
  resolveSchwingenChapter,
} from "@/features/schwingen/seo";
import { buildHomeBreadcrumbs } from "@/lib/page-helpers";
import { chapterKeys } from "@/lib/routes/definitions";
import { chapterPath, routePath } from "@/lib/routes/helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { locales } from "@/types/locale";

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
  const resolved = await resolveSchwingenChapter(params);
  if (!resolved) {
    return {};
  }
  const { lang, key, meta } = resolved;
  return buildPageMetadata({
    locale: lang,
    title: meta.seoTitle[lang],
    description: meta.seoDescription[lang],
    itPath: chapterPath("it", key),
    dePath: chapterPath("de", key),
    type: "article",
    image: { url: meta.coverImage, alt: meta.coverAlt[lang] },
  });
}

export default async function SchwingenChapterPage({
  params,
}: {
  params: Promise<{ lang: string; chapter: string }>;
}) {
  const resolved = await resolveSchwingenChapter(params);
  if (!resolved) {
    notFound();
  }
  const { lang, key, meta } = resolved;
  const content = getSchwingenPageContent(lang);
  const nav = getNavigationContent(lang);
  const schwingenUrl = routePath(lang, "schwingen");
  const currentUrl = chapterPath(lang, key);
  const breadcrumbLd = buildHomeBreadcrumbs(lang, [
    { name: nav.schwingen, path: schwingenUrl },
    { name: meta.title[lang], path: currentUrl },
  ]);
  const articleLd = buildSchwingenChapterArticleJsonLd(lang, meta, content.coverLabel);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={articleLd} />
      <ChapterPageView locale={lang} meta={meta} content={content} />
    </>
  );
}
