import type { ComponentType } from "react";
import type { ChapterKey } from "@/lib/routes/definitions";
import type { Locale } from "@/types/locale";
import {
  getFederationContent,
  getFestivalsContent,
  getOriginsContent,
  getRulesContent,
  getTechniquesContent,
  getValuesContent,
} from "@/content/pages/schwingen/get";
import { FederationChapter } from "./federation-chapter";
import { FestivalsChapter } from "./festivals-chapter";
import { OriginsChapter } from "./origins-chapter";
import { RulesChapter } from "./rules-chapter";
import { TechniquesChapter } from "./techniques-chapter";
import { ValuesChapter } from "./values-chapter";

export const chapterComponents: Record<ChapterKey, ComponentType<{ locale: Locale }>> = {
  origins: OriginsChapter,
  rules: RulesChapter,
  techniques: TechniquesChapter,
  federation: FederationChapter,
  festivals: FestivalsChapter,
  values: ValuesChapter,
};

const chapterIntroGetters: Record<ChapterKey, (locale: Locale) => { intro: string }> = {
  origins: getOriginsContent,
  rules: getRulesContent,
  techniques: getTechniquesContent,
  federation: getFederationContent,
  festivals: getFestivalsContent,
  values: getValuesContent,
};

export function getChapterIntro(key: ChapterKey, locale: Locale): string {
  return chapterIntroGetters[key](locale).intro;
}
