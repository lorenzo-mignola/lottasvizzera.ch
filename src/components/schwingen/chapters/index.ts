import type { ComponentType } from "react";
import type { ChapterKey } from "@/lib/routes";
import type { Locale, LocalizedText } from "@/types/locale";
import { federationContent } from "@/content/pages/schwingen/federation";
import { festivalsContent } from "@/content/pages/schwingen/festivals";
import { originsContent } from "@/content/pages/schwingen/origins";
import { rulesContent } from "@/content/pages/schwingen/rules";
import { techniquesContent } from "@/content/pages/schwingen/techniques";
import { valuesContent } from "@/content/pages/schwingen/values";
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

export const chapterIntros: Record<ChapterKey, LocalizedText> = {
  origins: originsContent.intro,
  rules: rulesContent.intro,
  techniques: techniquesContent.intro,
  federation: federationContent.intro,
  festivals: festivalsContent.intro,
  values: valuesContent.intro,
};
