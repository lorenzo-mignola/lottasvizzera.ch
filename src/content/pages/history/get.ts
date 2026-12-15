import type { HistoryPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { historyDe } from "./de";
import { historyIt } from "./it";

const byLocale = {
  it: historyIt,
  de: historyDe,
} satisfies Record<Locale, HistoryPageContent>;

export type { HistoryPageContent } from "./schema";

export function getHistoryPageContent(locale: Locale): HistoryPageContent {
  return byLocale[locale];
}
