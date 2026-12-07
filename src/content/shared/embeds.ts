import type { Locale, Localized, LocalizedText } from "@/types/locale";
import { localize } from "@/types/locale";

const embedsData = {
  mapsExternal: {
    it: "Apri itinerario in Google Maps",
    de: "Route in Google Maps öffnen",
  },
  mapsLoading: {
    it: "Caricamento della mappa...",
    de: "Karte wird geladen...",
  },
  documentsExternal: {
    it: "Apri elenco in una nuova scheda",
    de: "Dokumentenliste in neuem Tab öffnen",
  },
  documentsLoading: {
    it: "Caricamento dei documenti...",
    de: "Dokumente werden geladen...",
  },
} satisfies Record<string, LocalizedText>;

export type EmbedsContent = Localized<typeof embedsData>;

export function getEmbedsContent(locale: Locale): EmbedsContent {
  return localize(embedsData, locale);
}
