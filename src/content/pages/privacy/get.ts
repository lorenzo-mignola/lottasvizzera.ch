import type { PrivacyPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { privacyDe } from "./de";
import { privacyIt } from "./it";

const byLocale = {
  it: privacyIt,
  de: privacyDe,
} satisfies Record<Locale, PrivacyPageContent>;

export type { PrivacyPageContent } from "./schema";

export function getPrivacyPageContent(locale: Locale): PrivacyPageContent {
  return byLocale[locale];
}
