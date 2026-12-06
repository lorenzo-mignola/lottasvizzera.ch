import type { Metadata } from "next";
import type { Locale } from "@/types/locale";
import { defaultLocale, isLocale, locales } from "@/types/locale";

export const SITE_URL = "https://www.lottasvizzera.ch";

export type RouteKey
  = | "home"
    | "schwingen"
    | "training"
    | "events"
    | "association"
    | "history"
    | "partners"
    | "documents"
    | "documentsOthers"
    | "membership"
    | "contacts"
    | "privacy";

export const chapterKeys = [
  "origins",
  "rules",
  "techniques",
  "federation",
  "festivals",
  "values",
] as const;

export type ChapterKey = (typeof chapterKeys)[number];

export const localizedSlugs: Record<RouteKey, Record<Locale, string>> = {
  home: { it: "", de: "" },
  schwingen: { it: "lotta-svizzera", de: "schwingen" },
  training: { it: "allenamenti", de: "training" },
  events: { it: "eventi", de: "anlaesse" },
  association: { it: "associazione", de: "verein" },
  history: { it: "storia", de: "geschichte" },
  partners: { it: "partner", de: "partner" },
  documents: { it: "documenti", de: "dokumente" },
  documentsOthers: { it: "documenti/altri", de: "dokumente/weitere" },
  membership: { it: "iscrizione", de: "mitglied-werden" },
  contacts: { it: "contatti", de: "kontakt" },
  privacy: { it: "privacy", de: "datenschutz" },
};

export const internalPaths: Record<RouteKey, string> = {
  home: "",
  schwingen: "schwingen",
  training: "training",
  events: "events",
  association: "association",
  history: "history",
  partners: "partners",
  documents: "documents",
  documentsOthers: "documents/others",
  membership: "membership",
  contacts: "contacts",
  privacy: "privacy",
};

export const chapterSlugs: Record<ChapterKey, Record<Locale, string>> = {
  origins: { it: "origini", de: "ursprung" },
  rules: { it: "regole", de: "regeln" },
  techniques: { it: "prese", de: "griffe" },
  federation: { it: "federazione", de: "verband" },
  festivals: { it: "feste", de: "feste" },
  values: { it: "valori", de: "werte" },
};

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

export function getChapterKeyFromSlug(
  locale: Locale,
  slug: string,
): ChapterKey | null {
  for (const key of chapterKeys) {
    if (chapterSlugs[key][locale] === slug || key === slug) {
      return key;
    }
  }
  return null;
}

export function resolveCanonicalRedirect(
  locale: Locale,
  restSegments: string[],
): string | null {
  if (restSegments.length === 0) {
    return null;
  }

  const joined = restSegments.join("/");

  // Internal chapter route: /it/schwingen/origins or /de/schwingen/origins -> canonical localized chapter path
  if (
    restSegments.length === 2
    && (restSegments[0] === "schwingen"
      || restSegments[0] === localizedSlugs.schwingen[locale])
  ) {
    const chapterKey = getChapterKeyFromSlug(locale, restSegments[1]);
    if (chapterKey) {
      const canonical = chapterPath(locale, chapterKey);
      if (canonical !== `/${locale}/${joined}`) {
        return canonical;
      }
      return null;
    }
  }

  // Internal documents/others -> canonical localized path
  if (joined === internalPaths.documentsOthers) {
    const canonical = routePath(locale, "documentsOthers");
    return canonical !== `/${locale}/${joined}`
      ? canonical
      : null;
  }

  // Internal documents/:year -> canonical localized path
  if (
    restSegments.length === 2
    && restSegments[0] === internalPaths.documents
    && /^\d{4}$/.test(restSegments[1])
  ) {
    const canonical = documentYearPath(locale, restSegments[1]);
    return canonical !== `/${locale}/${joined}`
      ? canonical
      : null;
  }

  // Internal top-level route -> canonical localized path
  for (const key of Object.keys(internalPaths) as RouteKey[]) {
    if (key === "home" || key === "documentsOthers") {
      continue;
    }
    if (joined === internalPaths[key]) {
      const canonical = routePath(locale, key);
      return canonical !== `/${locale}/${joined}`
        ? canonical
        : null;
    }
  }

  return null;
}

export function resolveInternalRewrite(
  locale: Locale,
  restSegments: string[],
): string | null {
  if (restSegments.length === 0) {
    return null;
  }

  const joined = restSegments.join("/");

  // Chapter route: /it/lotta-svizzera/regole -> /it/schwingen/rules
  if (
    restSegments.length === 2
    && restSegments[0] === localizedSlugs.schwingen[locale]
  ) {
    const chapterKey = getChapterKeyFromSlug(locale, restSegments[1]);
    if (chapterKey) {
      return `/${locale}/schwingen/${chapterKey}`;
    }
  }

  // Document others: /it/documenti/altri -> /it/documents/others
  if (joined === localizedSlugs.documentsOthers[locale]) {
    return `/${locale}/documents/others`;
  }

  // Document year: /it/documenti/2026 -> /it/documents/2026
  if (
    restSegments.length === 2
    && restSegments[0] === localizedSlugs.documents[locale]
    && /^\d{4}$/.test(restSegments[1])
  ) {
    return `/${locale}/documents/${restSegments[1]}`;
  }

  // Top-level static localized routes
  for (const key of Object.keys(localizedSlugs) as RouteKey[]) {
    if (key === "home" || key === "documentsOthers") {
      continue;
    }
    if (joined === localizedSlugs[key][locale]) {
      const target = `/${locale}/${internalPaths[key]}`;
      if (target !== `/${locale}/${joined}`) {
        return target;
      }
      return null;
    }
  }

  return null;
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

  const currentLocale = isLocale(segments[0])
    ? segments[0]
    : defaultLocale;
  const rest = isLocale(segments[0])
    ? segments.slice(1)
    : segments;

  if (rest.length === 0) {
    return `/${targetLocale}`;
  }

  const joined = rest.join("/");

  // Chapter route (localized or internal)
  if (
    rest.length === 2
    && (rest[0] === localizedSlugs.schwingen[currentLocale]
      || rest[0] === "schwingen")
  ) {
    const chapterKey = getChapterKeyFromSlug(currentLocale, rest[1]);
    if (chapterKey) {
      return chapterPath(targetLocale, chapterKey);
    }
  }

  // Documents others
  if (
    joined === localizedSlugs.documentsOthers[currentLocale]
    || joined === "documents/others"
  ) {
    return routePath(targetLocale, "documentsOthers");
  }

  // Documents year
  if (
    rest.length === 2
    && (rest[0] === localizedSlugs.documents[currentLocale]
      || rest[0] === "documents")
    && /^\d{4}$/.test(rest[1])
  ) {
    return documentYearPath(targetLocale, rest[1]);
  }

  // Top-level routes
  for (const key of Object.keys(localizedSlugs) as RouteKey[]) {
    if (key === "home" || key === "documentsOthers") {
      continue;
    }
    if (
      joined === localizedSlugs[key][currentLocale]
      || joined === internalPaths[key]
    ) {
      return routePath(targetLocale, key);
    }
  }

  return `/${targetLocale}`;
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
