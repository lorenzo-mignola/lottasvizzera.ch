import type { PartnersPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { partnersDe } from "./de";
import { partnersIt } from "./it";

const byLocale = {
  it: partnersIt,
  de: partnersDe,
} satisfies Record<Locale, PartnersPageContent>;

export type { PartnersPageContent } from "./schema";

export function getPartnersPageContent(locale: Locale): PartnersPageContent {
  return byLocale[locale];
}
