import type { MembershipPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { membershipDe } from "./de";
import { membershipIt } from "./it";

const byLocale = {
  it: membershipIt,
  de: membershipDe,
} satisfies Record<Locale, MembershipPageContent>;

export type { MembershipPageContent } from "./schema";

export function getMembershipPageContent(locale: Locale): MembershipPageContent {
  return byLocale[locale];
}
