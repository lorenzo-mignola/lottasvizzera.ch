import type { Metadata } from "next";
import type { ChapterKey, RouteKey } from "@/lib/routes/definitions";
import type { Locale } from "@/types/locale";
import {
  chapterKeys,
  chapterSlugs,
  internalPaths,
  localizedSlugs,
} from "@/lib/routes/definitions";
import { defaultLocale, isLocale, locales } from "@/types/locale";

const YEAR_SEGMENT_RE = /^\d{4}$/;

const topLevelRouteKeys = (Object.keys(internalPaths) as RouteKey[]).filter(
  key => key !== "home" && key !== "documentsOthers" && key !== "schwingenGlossary",
);

export function routePath(locale: Locale, key: RouteKey): string {
  const slug = localizedSlugs[key][locale];
  return slug
    ? `/${locale}/${slug}`
    : `/${locale}`;
}

export function chapterPath(locale: Locale, chapter: ChapterKey): string {
  return `/${locale}/${localizedSlugs.schwingen[locale]}/${chapterSlugs[chapter][locale]}`;
}

export function documentYearPath(locale: Locale, year: string): string {
  return `/${locale}/${localizedSlugs.documents[locale]}/${year}`;
}

export function getChapterKeyFromSlug(locale: Locale, slug: string): ChapterKey | null {
  return chapterKeys.find(key => chapterSlugs[key][locale] === slug || key === slug) ?? null;
}

function resolveChapterKey(locale: Locale, rest: string[], includeInternal: boolean): ChapterKey | null {
  if (rest.length !== 2) {
    return null;
  }
  const matchesPrefix = rest[0] === localizedSlugs.schwingen[locale]
    || (includeInternal && rest[0] === "schwingen");
  return matchesPrefix
    ? getChapterKeyFromSlug(locale, rest[1])
    : null;
}

function isDocumentYear(rest: string[], prefix: string, altPrefix?: string): boolean {
  return rest.length === 2
    && (rest[0] === prefix || rest[0] === altPrefix)
    && YEAR_SEGMENT_RE.test(rest[1]);
}

function findCanonicalTarget(locale: Locale, rest: string[]): string | null {
  const chapterKey = resolveChapterKey(locale, rest, true);
  if (chapterKey) {
    return chapterPath(locale, chapterKey);
  }
  const joined = rest.join("/");
  if (joined === internalPaths.documentsOthers) {
    return routePath(locale, "documentsOthers");
  }
  if (joined === internalPaths.schwingenGlossary) {
    return routePath(locale, "schwingenGlossary");
  }
  if (isDocumentYear(rest, internalPaths.documents)) {
    return documentYearPath(locale, rest[1]);
  }
  const topKey = topLevelRouteKeys.find(key => joined === internalPaths[key]);
  return topKey
    ? routePath(locale, topKey)
    : null;
}

export function resolveCanonicalRedirect(
  locale: Locale,
  restSegments: string[],
): string | null {
  if (restSegments.length === 0) {
    return null;
  }

  const current = `/${locale}/${restSegments.join("/")}`;
  const canonical = findCanonicalTarget(locale, restSegments);
  return canonical && canonical !== current
    ? canonical
    : null;
}

export function resolveInternalRewrite(
  locale: Locale,
  restSegments: string[],
): string | null {
  if (restSegments.length === 0) {
    return null;
  }

  const chapterKey = resolveChapterKey(locale, restSegments, false);
  if (chapterKey) {
    return `/${locale}/schwingen/${chapterKey}`;
  }

  const joined = restSegments.join("/");
  if (joined === localizedSlugs.documentsOthers[locale]) {
    return `/${locale}/documents/others`;
  }
  if (joined === localizedSlugs.schwingenGlossary[locale]) {
    return `/${locale}/schwingen/glossary`;
  }

  if (isDocumentYear(restSegments, localizedSlugs.documents[locale])) {
    return `/${locale}/documents/${restSegments[1]}`;
  }

  const topKey = topLevelRouteKeys.find(key => joined === localizedSlugs[key][locale]);
  if (!topKey) {
    return null;
  }

  const target = `/${locale}/${internalPaths[topKey]}`;
  return target !== `/${locale}/${joined}`
    ? target
    : null;
}

function translateRestPath(
  currentLocale: Locale,
  targetLocale: Locale,
  rest: string[],
): string | null {
  const chapterKey = resolveChapterKey(currentLocale, rest, true);
  if (chapterKey) {
    return chapterPath(targetLocale, chapterKey);
  }

  const joined = rest.join("/");
  if (
    joined === localizedSlugs.documentsOthers[currentLocale]
    || joined === "documents/others"
  ) {
    return routePath(targetLocale, "documentsOthers");
  }
  if (
    joined === localizedSlugs.schwingenGlossary[currentLocale]
    || joined === internalPaths.schwingenGlossary
  ) {
    return routePath(targetLocale, "schwingenGlossary");
  }

  if (isDocumentYear(rest, localizedSlugs.documents[currentLocale], "documents")) {
    return documentYearPath(targetLocale, rest[1]);
  }

  const topKey = topLevelRouteKeys.find(
    key => joined === localizedSlugs[key][currentLocale] || joined === internalPaths[key],
  );
  return topKey
    ? routePath(targetLocale, topKey)
    : null;
}

/**
 * Converte qualsiasi pathname pubblico (es. /it/allenamenti o /de/schwingen/regeln)
 * nella rotta equivalente per targetLocale, preservando capitoli e anni documenti.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return `/${targetLocale}`;
  }

  const currentLocale: Locale = isLocale(segments[0])
    ? segments[0]
    : defaultLocale;
  const rest = isLocale(segments[0])
    ? segments.slice(1)
    : segments;
  if (rest.length === 0) {
    return `/${targetLocale}`;
  }

  return translateRestPath(currentLocale, targetLocale, rest) ?? `/${targetLocale}`;
}

export function buildAlternates(
  locale: Locale,
  itPath: string,
  dePath: string,
): Metadata["alternates"] {
  const canonical = locale === "it"
    ? itPath
    : dePath;
  return {
    canonical,
    languages: {
      "it-CH": itPath,
      "it": itPath,
      "de-CH": dePath,
      "de": dePath,
      "x-default": itPath,
    },
  };
}

export function allLocaleStaticParams() {
  return locales.map(lang => ({ lang }));
}
