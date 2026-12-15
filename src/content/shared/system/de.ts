import type { SystemContent } from "./schema";

export const systemDe = {
  clubAcronym: "TKSV",
  closeLabel: "Schliessen",
  notFound: {
    title: "Seite nicht gefunden",
    body: "Die gesuchte Seite wurde möglicherweise verschoben oder umbenannt.",
    backHome: "Zur Startseite",
  },
  errorPage: {
    title: "Etwas ist schiefgelaufen",
    body: "Beim Laden der Seite ist ein unerwarteter Fehler aufgetreten.",
    retry: "Erneut versuchen",
    backHome: "Zur Startseite",
  },
} satisfies SystemContent;
