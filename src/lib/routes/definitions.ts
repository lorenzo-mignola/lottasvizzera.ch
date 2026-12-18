import type { Locale } from "@/types/locale";

export const SITE_URL = "https://www.lottasvizzera.ch";

export type RouteKey
  = | "home"
    | "schwingen"
    | "schwingenGlossary"
    | "training"
    | "events"
    | "association"
    | "history"
    | "partners"
    | "documents"
    | "documentsOthers"
    | "membership"
    | "contacts"
    | "privacy";

export const chapterKeys = [
  "origins",
  "rules",
  "techniques",
  "federation",
  "festivals",
  "values",
] as const;

export type ChapterKey = (typeof chapterKeys)[number];

export const localizedSlugs: Record<RouteKey, Record<Locale, string>> = {
  home: { it: "", de: "" },
  schwingen: { it: "lotta-svizzera", de: "schwingen" },
  schwingenGlossary: { it: "lotta-svizzera/glossario", de: "schwingen/glossar" },
  training: { it: "allenamenti", de: "training" },
  events: { it: "eventi", de: "anlaesse" },
  association: { it: "associazione", de: "verein" },
  history: { it: "storia", de: "geschichte" },
  partners: { it: "partner", de: "partner" },
  documents: { it: "documenti", de: "dokumente" },
  documentsOthers: { it: "documenti/altri", de: "dokumente/weitere" },
  membership: { it: "iscrizione", de: "mitglied-werden" },
  contacts: { it: "contatti", de: "kontakt" },
  privacy: { it: "privacy", de: "datenschutz" },
};

export const internalPaths: Record<RouteKey, string> = {
  home: "",
  schwingen: "schwingen",
  schwingenGlossary: "schwingen/glossary",
  training: "training",
  events: "events",
  association: "association",
  history: "history",
  partners: "partners",
  documents: "documents",
  documentsOthers: "documents/others",
  membership: "membership",
  contacts: "contacts",
  privacy: "privacy",
};

export const chapterSlugs: Record<ChapterKey, Record<Locale, string>> = {
  origins: { it: "origini", de: "ursprung" },
  rules: { it: "regole", de: "regeln" },
  techniques: { it: "prese", de: "griffe" },
  federation: { it: "federazione", de: "verband" },
  festivals: { it: "feste", de: "feste" },
  values: { it: "valori", de: "werte" },
};
