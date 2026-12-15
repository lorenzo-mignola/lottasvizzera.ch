import type { DocumentsPageContent, DocumentYearMeta } from "./schema";
import type { Locale } from "@/types/locale";
import { documentsDe, getDocumentYearCtaDe, getDocumentYearMetaDe } from "./de";
import { documentsIt, getDocumentYearCtaIt, getDocumentYearMetaIt } from "./it";

const byLocale = {
  it: documentsIt,
  de: documentsDe,
} satisfies Record<Locale, DocumentsPageContent>;

const yearCtaByLocale = {
  it: getDocumentYearCtaIt,
  de: getDocumentYearCtaDe,
} satisfies Record<Locale, (year: string) => string>;

const yearMetaByLocale = {
  it: getDocumentYearMetaIt,
  de: getDocumentYearMetaDe,
} satisfies Record<Locale, (year: string) => DocumentYearMeta>;

export type { DocumentsPageContent, DocumentYearMeta } from "./schema";

export function getDocumentsPageContent(locale: Locale): DocumentsPageContent {
  return byLocale[locale];
}

export function getDocumentYearCta(locale: Locale, year: string): string {
  return yearCtaByLocale[locale](year);
}

export function getDocumentYearMeta(locale: Locale, year: string): DocumentYearMeta {
  return yearMetaByLocale[locale](year);
}
