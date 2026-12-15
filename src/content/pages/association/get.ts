import type { AssociationPageContent } from "./schema";
import type { Locale } from "@/types/locale";
import { associationDe } from "./de";
import { associationIt } from "./it";

const byLocale = {
  it: associationIt,
  de: associationDe,
} satisfies Record<Locale, AssociationPageContent>;

export type { AssociationPageContent } from "./schema";

export function getAssociationPageContent(locale: Locale): AssociationPageContent {
  return byLocale[locale];
}
