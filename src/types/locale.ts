export const locales = ["it", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "it";

export const localeLabels: Record<Locale, string> = {
  it: "Italiano",
  de: "Deutsch",
};

export interface LocalizedText {
  readonly it: string;
  readonly de: string;
}

export type Localized<T>
  = T extends LocalizedText
    ? Exclude<keyof T, Locale> extends never
      ? string
      : { [K in keyof T]: Localized<T[K]> }
    : T extends ReadonlyArray<infer U>
      ? Array<Localized<U>>
      : T extends Record<string, unknown>
        ? { [K in keyof T]: Localized<T[K]> }
        : T;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

function isLocalizedText(value: unknown): value is LocalizedText {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const keys = Object.keys(value);
  return (
    keys.length === 2
    && "it" in value
    && "de" in value
    && typeof (value as Record<string, unknown>).it === "string"
    && typeof (value as Record<string, unknown>).de === "string"
  );
}

export function localize<T>(value: T, locale: Locale): Localized<T> {
  if (isLocalizedText(value)) {
    return value[locale] as Localized<T>;
  }
  if (Array.isArray(value)) {
    return value.map(item => localize(item, locale)) as Localized<T>;
  }
  if (typeof value === "object" && value !== null) {
    const result: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      result[key] = localize(entry, locale);
    }
    return result as Localized<T>;
  }
  return value as Localized<T>;
}
