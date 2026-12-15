import type { HistoryPageContent } from "./schema";
import { historyMedia } from "./schema";

export const historyDe = {
  meta: {
    title: "Geschichte des Schwingens im Tessin (1895-2026) · TKSV",
    description: "Von den ersten Klubs der Gotthardbahn-Arbeiter über die Kantonalschwingfeste in Cadenazzo und Biasca bis zur Schwinghalle in Sigirino 2026.",
    ogImage: {
      url: historyMedia.ogBiasca,
      alt: "Zweites Tessiner Kantonalschwingfest in Biasca 2025",
    },
  },
  label: "Unsere Geschichte",
  title: "Wurzeln mit Geschichte, ein neues Zuhause.",
  lead: "Von den ersten Klubs der Gotthardbahn-Arbeiter bis zur eigenen Schwinghalle in Sigirino: acht Etappen des Schwingens im Tessin.",
  schwingenCta: "Zum vollständigen Leitfaden Schwingen",
} satisfies HistoryPageContent;
