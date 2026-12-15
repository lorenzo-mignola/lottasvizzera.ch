import type { HistoryPageContent } from "./schema";
import { historyMedia } from "./schema";

export const historyIt = {
  meta: {
    title: "Storia della lotta svizzera in Ticino (1895-2026) · ATLS",
    description: "Dai club dei lavoratori del Gottardo alle Feste cantonali di Cadenazzo e Biasca fino alla palestra di Sigirino del 2026: otto tappe in Ticino.",
    ogImage: {
      url: historyMedia.ogBiasca,
      alt: "Seconda Festa cantonale ticinese di lotta svizzera a Biasca nel 2025",
    },
  },
  label: "La nostra storia",
  title: "Radici lontane, una nuova casa.",
  lead: "Dai primi club dei lavoratori della ferrovia del Gottardo alla palestra dedicata di Sigirino: otto tappe che raccontano come la lotta svizzera ha messo radici in Ticino.",
  schwingenCta: "Scopri la guida completa alla lotta svizzera",
} satisfies HistoryPageContent;
