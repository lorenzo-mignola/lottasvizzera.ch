import type { ChapterKey } from "@/lib/routes";
import type { LocalizedText } from "@/types/locale";

export interface ChapterMeta {
  key: ChapterKey;
  order: number;
  title: LocalizedText;
  shortTitle: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
}

export interface TimelineEntry {
  year: LocalizedText;
  title: LocalizedText;
  body: LocalizedText[];
  image: string;
  imageAlt: LocalizedText;
}

export interface RuleCard {
  label: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface TechniqueStep {
  step: number;
  text: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface TechniqueSequence {
  id: string;
  title: LocalizedText;
  lead: LocalizedText;
  steps: TechniqueStep[];
}

export interface ScoreRow {
  score: string;
  symbol: string;
  label: LocalizedText;
  description: LocalizedText;
}

export interface RegionalFederation {
  code: "BKSV" | "ISV" | "NOSV" | "NWSV" | "SWSV";
  name: LocalizedText;
  cantons: LocalizedText;
  logo: string;
  isTicinoRegion?: boolean;
}

export interface FestivalItem {
  label: LocalizedText;
  title: LocalizedText;
  body: LocalizedText[];
  image: string;
  imageAlt: LocalizedText;
}
