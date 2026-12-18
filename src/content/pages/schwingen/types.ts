import type { ChapterKey } from "@/lib/routes/definitions";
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

export interface MediaImage {
  src: string;
  alt: string;
}

export interface SchwingenPageContent {
  meta: {
    title: string;
    description: string;
    ogImage: {
      url: string;
      alt: string;
    };
  };
  coverLabel: string;
  coverTitle: string;
  coverLead: string;
  ticinoLink: string;
  chaptersNavLabel: string;
  openChapter: string;
  pager: {
    previous: string;
    next: string;
    backToOverview: string;
    guideTitle: string;
    tryLiveLabel: string;
    tryLiveTitle: string;
  };
  techniquesHeading: string;
  chapterCtaTitle: string;
  chapterCtaBody: string;
  chapterCtaAction: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  body: string[];
  image: string;
  imageAlt: string;
}

export interface OtherSportItem {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface OriginsContent {
  intro: string;
  milestones: TimelineEntry[];
  otherSports: {
    label: string;
    title: string;
    items: OtherSportItem[];
  };
}

export interface RuleCard {
  label: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface StartingGripStep {
  step: number;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface ScoreRow {
  score: string;
  symbol: string;
  label: string;
  description: string;
}

export interface BackContactItem {
  label: string;
  image: string;
}

export interface RulesContent {
  intro: string;
  basics: RuleCard[];
  startingGrip: {
    label: string;
    title: string;
    steps: StartingGripStep[];
  };
  bout: {
    label: string;
    title: string;
    intro: string;
    stopReasons: string[];
    closingNote: string;
  };
  scoring: {
    label: string;
    title: string;
    legend: string;
    columns: {
      score: string;
      result: string;
      description: string;
    };
    rows: ScoreRow[];
    penaltyTitle: string;
    penaltyBody: string;
    notenblattTitle: string;
    notenblattBody: string;
  };
  backContact: {
    label: string;
    title: string;
    body: string;
    items: BackContactItem[];
  };
}

export interface TechniqueStep {
  step: number;
  text: string;
  image: string;
  imageAlt: string;
}

export interface TechniqueSequence {
  id: string;
  title: string;
  lead: string;
  steps: TechniqueStep[];
}

export interface TechniquePillar {
  label: string;
  value: string;
}

export interface TechniquesContent {
  intro: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  pillars: TechniquePillar[];
  sequences: TechniqueSequence[];
  videoArchive: {
    label: string;
    title: string;
    body: string;
    cta: string;
  };
  gripChange: {
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
  };
  bridge: {
    label: string;
    title: string;
    body: string;
    images: MediaImage[];
  };
  safetyNote: string;
}

export interface RegionalFederation {
  code: "BKSV" | "ISV" | "NOSV" | "NWSV" | "SWSV";
  name: string;
  cantons: string;
  logo: string;
  isTicinoRegion?: boolean;
}

export interface StructureCard {
  title: string;
  body: string;
}

export interface FederationStat {
  label: string;
  value: string;
}

export interface FederationContent {
  intro: string;
  mapHeading: string;
  mapEnlargeLabel: string;
  mapAlt: string;
  mapLegendHeading: string;
  ticinoRegionNote: string;
  esvFootnote: string;
  regions: RegionalFederation[];
  structureCards: StructureCard[];
  statsHeading: string;
  stats: FederationStat[];
  womenNote: {
    title: string;
    body: string;
  };
}

export interface FestivalItem {
  label: string;
  title: string;
  body: string[];
  image: string;
  imageAlt: string;
}

export interface FestivalPhase {
  title: string;
  body: string;
}

export interface FestivalAwardItem {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface FestivalsContent {
  intro: string;
  dayFlow: {
    label: string;
    title: string;
    intro: string;
    phases: FestivalPhase[];
    finalNote: string;
    categoriesTitle: string;
    categoriesBody: string;
  };
  awards: {
    label: string;
    title: string;
    items: FestivalAwardItem[];
    titlesHeading: string;
    titles: Array<{
      term: string;
      description: string;
    }>;
  };
  levelsHeading: string;
  levels: FestivalItem[];
  federal: {
    label: string;
    title: string;
    items: FestivalItem[];
    recordTitle: string;
    recordBody: string;
    liveSeason: {
      label: string;
      body: string;
      rhythm: string;
      esvCalendarLabel: string;
      isvFestivalsLabel: string;
    };
  };
}

export interface ValueItem {
  title: string;
  body: string;
}

export interface ValuesContent {
  intro: string;
  coreGesture: {
    label: string;
    title: string;
    body: string;
    images: MediaImage[];
  };
  fiveValues: ValueItem[];
  community: {
    title: string;
    body: string;
    image: string;
    imageAlt: string;
  };
  gabentempel: {
    title: string;
    body: string;
    gratitudeTitle: string;
    gratitudeBody: string;
    images: MediaImage[];
  };
  neutrality: {
    title: string;
    body: string;
    image: string;
    imageAlt: string;
  };
  crown: {
    title: string;
    body: string;
    image: string;
    imageAlt: string;
  };
}

export interface GlossaryTerm {
  term: string;
  translation?: string;
  definition: string;
}

export interface GlossaryGroup {
  heading: string;
  items: GlossaryTerm[];
}

export interface GlossaryContent {
  title: string;
  shortTitle: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  calloutAction: string;
  calloutPreview: string[];
  groups: GlossaryGroup[];
}
