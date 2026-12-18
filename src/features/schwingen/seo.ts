import type { ChapterMeta, GlossaryContent, SchwingenPageContent } from "@/content/pages/schwingen/types";
import type { Locale } from "@/types/locale";
import { getChapterMeta, schwingenChapters } from "@/content/pages/schwingen/chapters";
import { SITE_URL } from "@/lib/routes/definitions";
import { chapterPath, getChapterKeyFromSlug, routePath } from "@/lib/routes/helpers";
import { buildArticleJsonLd, buildCollectionJsonLd } from "@/lib/seo/page-json-ld";
import { isLocale } from "@/types/locale";

export async function resolveSchwingenChapter(
  params: Promise<{ lang: string; chapter: string }>,
) {
  const { lang, chapter } = await params;
  if (!isLocale(lang)) {
    return null;
  }
  const key = getChapterKeyFromSlug(lang, chapter);
  if (!key) {
    return null;
  }
  const meta = getChapterMeta(key);
  if (!meta) {
    return null;
  }
  return { lang, key, meta };
}

export function buildSchwingenCollectionJsonLd(
  locale: Locale,
  content: SchwingenPageContent,
) {
  return buildCollectionJsonLd({
    locale,
    name: content.coverTitle,
    description: content.meta.description,
    path: routePath(locale, "schwingen"),
    items: schwingenChapters.map(chapter => ({
      name: chapter.title[locale],
      description: chapter.summary[locale],
      path: chapterPath(locale, chapter.key),
    })),
  });
}

export function buildSchwingenChapterArticleJsonLd(
  locale: Locale,
  meta: ChapterMeta,
  sectionLabel: string,
) {
  return buildArticleJsonLd({
    locale,
    title: meta.seoTitle[locale].replace(/\s*·\s*(?:ATLS|TKSV)$/, ""),
    description: meta.seoDescription[locale],
    path: chapterPath(locale, meta.key),
    image: meta.coverImage,
    section: sectionLabel,
  });
}

export function buildSchwingenGlossaryJsonLd(
  locale: Locale,
  glossary: GlossaryContent,
) {
  const path = routePath(locale, "schwingenGlossary");
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "name": glossary.title,
    "description": glossary.seoDescription,
    "url": `${SITE_URL}${path}`,
    "inLanguage": locale === "de"
      ? "de-CH"
      : "it-CH",
    "hasDefinedTerm": glossary.groups.flatMap(group =>
      group.items.map(item => ({
        "@type": "DefinedTerm",
        "name": item.translation
          ? `${item.term} (${item.translation})`
          : item.term,
        "description": item.definition,
      })),
    ),
  };
}
