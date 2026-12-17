import type {
  FederationContent,
  FestivalsContent,
  GlossaryContent,
  OriginsContent,
  RulesContent,
  SchwingenPageContent,
  TechniquesContent,
  ValuesContent,
} from "./types";
import type { Locale } from "@/types/locale";
import { federationDe } from "./de/federation";
import { festivalsDe } from "./de/festivals";
import { glossaryDe } from "./de/glossary";
import { originsDe } from "./de/origins";
import { schwingenOverviewDe } from "./de/overview";
import { rulesDe } from "./de/rules";
import { techniquesDe } from "./de/techniques";
import { valuesDe } from "./de/values";
import { federationIt } from "./it/federation";
import { festivalsIt } from "./it/festivals";
import { glossaryIt } from "./it/glossary";
import { originsIt } from "./it/origins";
import { schwingenOverviewIt } from "./it/overview";
import { rulesIt } from "./it/rules";
import { techniquesIt } from "./it/techniques";
import { valuesIt } from "./it/values";

const overviewByLocale: Record<Locale, SchwingenPageContent> = {
  it: schwingenOverviewIt,
  de: schwingenOverviewDe,
};

const originsByLocale: Record<Locale, OriginsContent> = {
  it: originsIt,
  de: originsDe,
};

const rulesByLocale: Record<Locale, RulesContent> = {
  it: rulesIt,
  de: rulesDe,
};

const techniquesByLocale: Record<Locale, TechniquesContent> = {
  it: techniquesIt,
  de: techniquesDe,
};

const federationByLocale: Record<Locale, FederationContent> = {
  it: federationIt,
  de: federationDe,
};

const festivalsByLocale: Record<Locale, FestivalsContent> = {
  it: festivalsIt,
  de: festivalsDe,
};

const valuesByLocale: Record<Locale, ValuesContent> = {
  it: valuesIt,
  de: valuesDe,
};

const glossaryByLocale: Record<Locale, GlossaryContent> = {
  it: glossaryIt,
  de: glossaryDe,
};

export function getSchwingenPageContent(locale: Locale): SchwingenPageContent {
  return overviewByLocale[locale];
}

export function getOriginsContent(locale: Locale): OriginsContent {
  return originsByLocale[locale];
}

export function getRulesContent(locale: Locale): RulesContent {
  return rulesByLocale[locale];
}

export function getTechniquesContent(locale: Locale): TechniquesContent {
  return techniquesByLocale[locale];
}

export function getFederationContent(locale: Locale): FederationContent {
  return federationByLocale[locale];
}

export function getFestivalsContent(locale: Locale): FestivalsContent {
  return festivalsByLocale[locale];
}

export function getValuesContent(locale: Locale): ValuesContent {
  return valuesByLocale[locale];
}

export function getGlossaryContent(locale: Locale): GlossaryContent {
  return glossaryByLocale[locale];
}

export type {
  FederationContent,
  FestivalsContent,
  GlossaryContent,
  OriginsContent,
  RulesContent,
  SchwingenPageContent,
  TechniquesContent,
  ValuesContent,
} from "./types";
