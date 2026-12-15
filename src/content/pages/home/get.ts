import type { HomePageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { homeDe } from "./de";
import { homeIt } from "./it";

const byLocale = {
  it: homeIt,
  de: homeDe,
} satisfies Record<Locale, HomePageContent>;

export type { HomePageContent } from "./schema";

export function getHomePageContent(locale: Locale): HomePageContent {
  return byLocale[locale];
}
