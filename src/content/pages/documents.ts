import type { Locale, Localized } from "@/types/locale";
import { localize } from "@/types/locale";

const documentsPageData = {
  meta: {
    title: {
      it: "Documenti ufficiali · ATLS",
      de: "Offizielle Dokumente · TKSV",
    },
    description: {
      it: "Documenti ufficiali dell’Associazione Ticinese di Lotta Svizzera (ATLS): documentazione annuale, statuti, formulari e archivio dal 2016.",
      de: "Offizielle Dokumente des Tessiner Kantonal-Schwingerverbands (TKSV): Jahresunterlagen, Statuten, Formulare und Archiv seit 2016.",
    },
    othersTitle: {
      it: "Documenti vari · ATLS",
      de: "Verschiedene Dokumente · TKSV",
    },
  },
  label: { it: "Documenti", de: "Dokumente" },
  title: {
    it: "Documenti ufficiali dell’ATLS.",
    de: "Offizielle Dokumente des TKSV.",
  },
  lead: {
    it: "Verbali, rapporti annuali, statuti e formulari dell’associazione.",
    de: "Protokolle, Jahresberichte, Statuten und Formulare des Verbands.",
  },
  yearPrefix: { it: "Documenti", de: "Dokumente" },
  openCta: { it: "Apri", de: "Öffnen" },
  archiveHeading: { it: "Archivio", de: "Archiv" },
  othersTitle: { it: "Documenti vari", de: "Verschiedene Dokumente" },
  othersDescription: {
    it: "Statuti, formulari e informazioni generali.",
    de: "Statuten, Formulare und allgemeine Unterlagen.",
  },
  breadcrumbSection: { it: "Documenti", de: "Dokumente" },
  otherYearsHeading: {
    it: "Consulta un altro anno",
    de: "Ein anderes Jahr ansehen",
  },
};

export type DocumentsPageContent = Localized<typeof documentsPageData>;

export function getDocumentsPageContent(locale: Locale): DocumentsPageContent {
  return localize(documentsPageData, locale);
}

export function getDocumentYearCta(locale: Locale, year: string): string {
  return locale === "de"
    ? `${year} öffnen`
    : `Apri ${year}`;
}

export function getDocumentYearMeta(locale: Locale, year: string) {
  return localize(
    {
      title: {
        it: `Documenti ${year} · ATLS`,
        de: `Dokumente ${year} · TKSV`,
      },
      description: {
        it: `Documenti ufficiali ${year} dell’Associazione Ticinese di Lotta Svizzera (ATLS).`,
        de: `Offizielle Dokumente ${year} des Tessiner Kantonal-Schwingerverbands (TKSV).`,
      },
    },
    locale,
  );
}
