import type { SiteDictionary } from "./types";
import type { Locale } from "@/types/locale";
import { deDictionary } from "./de";
import { itDictionary } from "./it";

const dictionaries: Record<Locale, SiteDictionary> = {
  it: itDictionary,
  de: deDictionary,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}

export type { SiteDictionary };
