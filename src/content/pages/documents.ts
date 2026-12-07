import type { Locale, Localized } from "@/types/locale";
import { localize } from "@/types/locale";

const documentsPageData = {
  meta: {
    title: {
      it: "Archivio documenti ufficiali (2016-2026) · ATLS",
      de: "Dokumentenarchiv (2016-2026) · TKSV",
    },
    description: {
      it: "Consulta i verbali, i rapporti annuali, i programmi e i formulari ufficiali dell’Associazione Ticinese di Lotta Svizzera dal 2016 a oggi.",
      de: "Protokolle, Jahresberichte, Programme und offizielle Formulare des Tessiner Kantonal-Schwingerverbands seit 2016.",
    },
    othersTitle: {
      it: "Documenti vari · Archivio ufficiale ATLS",
      de: "Verschiedene Dokumente · Offizielles Archiv TKSV",
    },
  },
  label: { it: "Archivio documenti", de: "Dokumentenarchiv" },
  title: {
    it: "La vita dell’ATLS, da consultare.",
    de: "Das Vereinsleben des TKSV zum Nachlesen.",
  },
  lead: {
    it: "Verbali, rapporti annuali, programmi e formulari organizzati per anno nell’archivio ufficiale dell’ATLS.",
    de: "Protokolle, Jahresberichte, Programme und Formulare nach Jahren geordnet im offiziellen Archiv des TKSV.",
  },
  yearPrefix: { it: "Documenti", de: "Dokumente" },
  othersTitle: { it: "Documenti vari", de: "Verschiedene Dokumente" },
  othersDescription: {
    it: "Statuti, formulari e documentazione generale dell’associazione.",
    de: "Statuten, Formulare und allgemeine Verbandsunterlagen.",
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

export function getDocumentYearMeta(locale: Locale, year: string) {
  return localize(
    {
      title: {
        it: `Documenti ${year} · Archivio ufficiale ATLS`,
        de: `Dokumente ${year} · Offizielles Archiv TKSV`,
      },
      description: {
        it: `Consulta verbali, rapporti, programmi e documenti ufficiali dell'anno ${year} dell'Associazione Ticinese di Lotta Svizzera (ATLS).`,
        de: `Protokolle, Berichte, Programme und offizielle Dokumente des Jahres ${year} des Tessiner Kantonal-Schwingerverbands (TKSV).`,
      },
    },
    locale,
  );
}
