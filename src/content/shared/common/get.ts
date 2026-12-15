import type { CommonContent } from "./schema";
import type { Locale } from "@/types/locale";
import { commonDe } from "./de";
import { commonIt } from "./it";

const byLocale = {
  it: commonIt,
  de: commonDe,
} satisfies Record<Locale, CommonContent>;

export type { CommonContent } from "./schema";

export function getCommonContent(locale: Locale): CommonContent {
  return byLocale[locale];
}
