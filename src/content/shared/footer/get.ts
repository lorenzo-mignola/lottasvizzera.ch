import type { FooterContent } from "./schema";
import type { Locale } from "@/types/locale";
import { footerDe } from "./de";
import { footerIt } from "./it";

const byLocale = {
  it: footerIt,
  de: footerDe,
} satisfies Record<Locale, FooterContent>;

export type { FooterContent } from "./schema";

export function getFooterContent(locale: Locale): FooterContent {
  return byLocale[locale];
}
