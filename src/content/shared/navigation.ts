import type { Locale, Localized, LocalizedText } from "@/types/locale";
import { localize } from "@/types/locale";

const navigationData = {
  skipToContent: { it: "Vai al contenuto", de: "Zum Inhalt springen" },
  homeAriaLabel: { it: "ATLS — pagina iniziale", de: "TKSV — Startseite" },
  mainNavLabel: { it: "Navigazione principale", de: "Hauptnavigation" },
  menuButton: { it: "Menu", de: "Menü" },
  menuTitle: { it: "Menu di navigazione", de: "Navigationsmenü" },
  languageLabel: { it: "Lingua", de: "Sprache" },
  home: { it: "Home", de: "Startseite" },
  schwingen: { it: "La lotta svizzera", de: "Schwingen" },
  training: { it: "Allenamenti", de: "Training" },
  events: { it: "Eventi", de: "Anlässe" },
  association: { it: "Associazione", de: "Verein" },
  associationOverview: { it: "Chi siamo e Comitato", de: "Über uns und Vorstand" },
  history: { it: "La nostra storia", de: "Unsere Geschichte" },
  partners: { it: "Partner", de: "Partner" },
  documents: { it: "Documenti", de: "Dokumente" },
  contacts: { it: "Contatti", de: "Kontakt" },
  tryCta: { it: "Vieni a provare", de: "Probetraining" },
  joinCta: { it: "Diventa membro", de: "Mitglied werden" },
} satisfies Record<string, LocalizedText>;

export type NavigationContent = Localized<typeof navigationData>;

export function getNavigationContent(locale: Locale): NavigationContent {
  return localize(navigationData, locale);
}
