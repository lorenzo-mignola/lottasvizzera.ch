import type { SystemContent } from "./schema";
import type { Locale } from "@/types/locale";
import { systemDe } from "./de";
import { systemIt } from "./it";

// Intentionally lightweight: imported by client error/not-found boundaries.
const byLocale = {
  it: systemIt,
  de: systemDe,
} satisfies Record<Locale, SystemContent>;

export type { SystemContent } from "./schema";

export function getSystemContent(locale: Locale): SystemContent {
  return byLocale[locale];
}
