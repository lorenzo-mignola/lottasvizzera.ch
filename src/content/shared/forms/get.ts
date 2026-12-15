import type { FormsContent } from "./schema";
import type { Locale } from "@/types/locale";
import { formsDe } from "./de";
import { formsIt } from "./it";

const byLocale = {
  it: formsIt,
  de: formsDe,
} satisfies Record<Locale, FormsContent>;

export type { FormsContent } from "./schema";

export function getFormsContent(locale: Locale): FormsContent {
  return byLocale[locale];
}
