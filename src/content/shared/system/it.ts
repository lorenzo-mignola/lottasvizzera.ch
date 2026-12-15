import type { SystemContent } from "./schema";

export const systemIt = {
  clubAcronym: "ATLS",
  closeLabel: "Chiudi",
  notFound: {
    title: "Pagina non trovata",
    body: "La pagina che stai cercando potrebbe essere stata spostata o rinominata.",
    backHome: "Torna alla pagina iniziale",
  },
  errorPage: {
    title: "Qualcosa è andato storto",
    body: "Si è verificato un errore imprevisto nel caricamento della pagina.",
    retry: "Riprova",
    backHome: "Torna alla pagina iniziale",
  },
} satisfies SystemContent;
