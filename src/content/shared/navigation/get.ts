import type { NavigationContent } from "./schema";
import type { Locale } from "@/types/locale";
import { navigationDe } from "./de";
import { navigationIt } from "./it";

const byLocale = {
  it: navigationIt,
  de: navigationDe,
} satisfies Record<Locale, NavigationContent>;

export type { NavigationContent } from "./schema";

export function getNavigationContent(locale: Locale): NavigationContent {
  return byLocale[locale];
}
