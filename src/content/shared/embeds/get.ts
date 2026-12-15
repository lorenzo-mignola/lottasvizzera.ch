import type { EmbedsContent } from "./schema";
import type { Locale } from "@/types/locale";
import { embedsDe } from "./de";
import { embedsIt } from "./it";

const byLocale = {
  it: embedsIt,
  de: embedsDe,
} satisfies Record<Locale, EmbedsContent>;

export type { EmbedsContent } from "./schema";

export function getEmbedsContent(locale: Locale): EmbedsContent {
  return byLocale[locale];
}
