import type { Locale, Localized, LocalizedText } from "@/types/locale";
import { localize } from "@/types/locale";

// Intentionally lightweight: imported by client error/not-found boundaries.
const systemData = {
  clubAcronym: { it: "ATLS", de: "TKSV" },
  closeLabel: { it: "Chiudi", de: "Schliessen" },
  notFound: {
    title: { it: "Pagina non trovata", de: "Seite nicht gefunden" },
    body: {
      it: "La pagina che stai cercando potrebbe essere stata spostata o rinominata.",
      de: "Die gesuchte Seite wurde möglicherweise verschoben oder umbenannt.",
    },
    backHome: { it: "Torna alla pagina iniziale", de: "Zur Startseite" },
  },
  errorPage: {
    title: { it: "Qualcosa è andato storto", de: "Etwas ist schiefgelaufen" },
    body: {
      it: "Si è verificato un errore imprevisto nel caricamento della pagina.",
      de: "Beim Laden der Seite ist ein unerwarteter Fehler aufgetreten.",
    },
    retry: { it: "Riprova", de: "Erneut versuchen" },
    backHome: { it: "Torna alla pagina iniziale", de: "Zur Startseite" },
  },
} satisfies {
  clubAcronym: LocalizedText;
  closeLabel: LocalizedText;
  notFound: Record<string, LocalizedText>;
  errorPage: Record<string, LocalizedText>;
};

export type SystemContent = Localized<typeof systemData>;

export function getSystemContent(locale: Locale): SystemContent {
  return localize(systemData, locale);
}
