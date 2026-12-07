import type { Locale, Localized } from "@/types/locale";
import { localize } from "@/types/locale";

const historyPageData = {
  meta: {
    title: {
      it: "Storia della lotta svizzera in Ticino (1895-2026) · ATLS",
      de: "Geschichte des Schwingens im Tessin (1895-2026) · TKSV",
    },
    description: {
      it: "Dai club dei lavoratori del Gottardo alle Feste cantonali di Cadenazzo e Biasca fino alla palestra di Sigirino del 2026: otto tappe in Ticino.",
      de: "Von den ersten Klubs der Gotthardbahn-Arbeiter über die Kantonalschwingfeste in Cadenazzo und Biasca bis zur Schwinghalle in Sigirino 2026.",
    },
    ogImage: {
      url: "/images/history/storia-tappa-7.webp",
      alt: {
        it: "Seconda Festa cantonale ticinese di lotta svizzera a Biasca nel 2025",
        de: "Zweites Tessiner Kantonalschwingfest in Biasca 2025",
      },
    },
  },
  label: { it: "La nostra storia", de: "Unsere Geschichte" },
  title: {
    it: "Radici lontane, una nuova casa.",
    de: "Wurzeln mit Geschichte, ein neues Zuhause.",
  },
  lead: {
    it: "Dai primi club dei lavoratori della ferrovia del Gottardo alla palestra dedicata di Sigirino: otto tappe che raccontano come la lotta svizzera ha messo radici in Ticino.",
    de: "Von den ersten Klubs der Gotthardbahn-Arbeiter bis zur eigenen Schwinghalle in Sigirino: acht Etappen des Schwingens im Tessin.",
  },
  schwingenCta: {
    it: "Scopri la guida completa alla lotta svizzera",
    de: "Zum vollständigen Leitfaden Schwingen",
  },
};

export type HistoryPageContent = Localized<typeof historyPageData>;

export function getHistoryPageContent(locale: Locale): HistoryPageContent {
  return localize(historyPageData, locale);
}
