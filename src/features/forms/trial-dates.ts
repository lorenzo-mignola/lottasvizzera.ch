import type { Locale } from "@/types/locale";

export interface TrialDateOption {
  id: "first" | "second" | "flexible";
  label: string;
  value: string;
}

const FLEXIBLE_LABELS: Record<Locale, string> = {
  it: "Da concordare",
  de: "Nach Vereinbarung",
};

const FALLBACK_LABELS: Record<Locale, { first: string; second: string }> = {
  it: {
    first: "Prossimo giovedì",
    second: "Giovedì successivo",
  },
  de: {
    first: "Nächster Donnerstag",
    second: "Übernächster Donnerstag",
  },
};

export function getStaticTrialDateOptions(locale: Locale): TrialDateOption[] {
  const fallback = FALLBACK_LABELS[locale];
  const flexible = FLEXIBLE_LABELS[locale];
  return [
    { id: "first", label: fallback.first, value: fallback.first },
    { id: "second", label: fallback.second, value: fallback.second },
    { id: "flexible", label: flexible, value: flexible },
  ];
}

function formatThursdayLabel(date: Date, locale: Locale): string {
  const intlLocale = locale === "de"
    ? "de-CH"
    : "it-CH";
  const formatted = new Intl.DateTimeFormat(intlLocale, {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/**
 * Returns the next two upcoming Thursdays relative to `now` (plus a flexible option).
 * If `now` is already Thursday at or after 16:00 local time, shifts to next week's Thursday
 * so parents aren't offered a session that is about to start.
 */
export function getUpcomingTrialDateOptions(locale: Locale, now: Date = new Date()): TrialDateOption[] {
  const currentDay = now.getDay(); // 0 = Sun ... 4 = Thu
  let daysUntilThursday = (4 - currentDay + 7) % 7;
  if (daysUntilThursday === 0 && now.getHours() >= 16) {
    daysUntilThursday = 7;
  }

  const first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilThursday);
  const second = new Date(first.getFullYear(), first.getMonth(), first.getDate() + 7);
  const firstLabel = formatThursdayLabel(first, locale);
  const secondLabel = formatThursdayLabel(second, locale);
  const flexible = FLEXIBLE_LABELS[locale];

  return [
    { id: "first", label: firstLabel, value: firstLabel },
    { id: "second", label: secondLabel, value: secondLabel },
    { id: "flexible", label: flexible, value: flexible },
  ];
}
