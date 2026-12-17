import type { DocumentsPageContent, DocumentYearMeta } from "./schema";

export const documentsDe = {
  meta: {
    title: "Offizielle Dokumente · TKSV",
    description: "Offizielle Dokumente des Tessiner Kantonal-Schwingerverbands (TKSV): Jahresunterlagen, Statuten, Formulare und Archiv seit 2016.",
    othersTitle: "Verschiedene Dokumente · TKSV",
  },
  label: "Dokumente",
  title: "Offizielle Dokumente des TKSV.",
  lead: "Protokolle, Jahresberichte, Statuten und Formulare des Verbands.",
  latestYearDescription: "Protokolle, Einladungen, Jahresberichte und aktuelle Mitteilungen.",
  yearPrefix: "Dokumente",
  openCta: "Öffnen",
  archiveHeading: "Archiv",
  othersTitle: "Verschiedene Dokumente",
  othersDescription: "Statuten, Formulare und allgemeine Unterlagen.",
  breadcrumbSection: "Dokumente",
  otherYearsHeading: "Ein anderes Jahr ansehen",
} satisfies DocumentsPageContent;

export function getDocumentYearCtaDe(year: string): string {
  return `Dokumente ${year} öffnen`;
}

export function getDocumentYearMetaDe(year: string): DocumentYearMeta {
  return {
    title: `Dokumente ${year} · TKSV`,
    description: `Offizielle Dokumente ${year} des Tessiner Kantonal-Schwingerverbands (TKSV).`,
  };
}
