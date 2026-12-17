import type { DocumentsPageContent, DocumentYearMeta } from "./schema";

export const documentsIt = {
  meta: {
    title: "Documenti ufficiali · ATLS",
    description: "Documenti ufficiali dell’Associazione Ticinese di Lotta Svizzera (ATLS): documentazione annuale, statuti, formulari e archivio dal 2016.",
    othersTitle: "Documenti vari · ATLS",
  },
  label: "Documenti",
  title: "Documenti ufficiali dell’ATLS.",
  lead: "Verbali, rapporti annuali, statuti e formulari dell’associazione.",
  latestYearDescription: "Verbali, convocazioni, rapporti annuali e comunicazioni più recenti.",
  yearPrefix: "Documenti",
  openCta: "Apri",
  archiveHeading: "Archivio",
  othersTitle: "Documenti vari",
  othersDescription: "Statuti, formulari e informazioni generali.",
  breadcrumbSection: "Documenti",
  otherYearsHeading: "Consulta un altro anno",
} satisfies DocumentsPageContent;

export function getDocumentYearCtaIt(year: string): string {
  return `Apri documenti ${year}`;
}

export function getDocumentYearMetaIt(year: string): DocumentYearMeta {
  return {
    title: `Documenti ${year} · ATLS`,
    description: `Documenti ufficiali ${year} dell’Associazione Ticinese di Lotta Svizzera (ATLS).`,
  };
}
