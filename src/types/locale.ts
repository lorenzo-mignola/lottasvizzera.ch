export const locales = ["it", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "it";

export const localeLabels: Record<Locale, string> = {
  it: "Italiano",
  de: "Deutsch",
};

export interface LocalizedText {
  it: string;
  de: string;
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
