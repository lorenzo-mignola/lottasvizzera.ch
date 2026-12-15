import type { ContactsPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { contactsDe } from "./de";
import { contactsIt } from "./it";

const byLocale = {
  it: contactsIt,
  de: contactsDe,
} satisfies Record<Locale, ContactsPageContent>;

export type { ContactReferent, ContactsPageContent } from "./schema";

export function getContactsPageContent(locale: Locale): ContactsPageContent {
  return byLocale[locale];
}
