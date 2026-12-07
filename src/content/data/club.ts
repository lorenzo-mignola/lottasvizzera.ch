import type { Locale, LocalizedText } from "@/types/locale";

export const clubInfo = {
  acronym: { it: "ATLS", de: "TKSV" } satisfies LocalizedText,
  fullName: {
    it: "Associazione Ticinese di Lotta Svizzera",
    de: "Tessiner Kantonal-Schwingerverband",
  } satisfies LocalizedText,
  motto: {
    it: "Radici svizzere. Cuore ticinese.",
    de: "Schweizer Wurzeln. Tessiner Herz.",
  } satisfies LocalizedText,
  foundedYear: 2012,
  email: "info@lottasvizzera.ch",
  partnerEmail: "sviluppo@lottasvizzera.ch",
  instagramUrl: "https://www.instagram.com/lottasvizzeraticino/",
  instagramHandle: "@lottasvizzeraticino",
  links: {
    esv: "https://esv.ch/",
    esvVideos: "https://esv.ch/schwingen/videos/",
    isv: "https://isv.ch/",
    gs: {
      it: "https://www.jugendundsport.ch/it/sportarten/schwingen-uebersicht.html",
      de: "https://www.jugendundsport.ch/de/sportarten/schwingen-uebersicht.html",
    } satisfies Record<Locale, string>,
  },
  stats: {
    activeWrestlers: 10,
    youthWrestlers: 7,
    committeeMembers: 7,
    passiveMembers: 287,
    honourMembers: 2,
    partners: 3,
  },
  membership: {
    passiveMinChf: 20,
    supporterMinChf: 50,
    maxChf: 100000,
    pdfUrl: "/documents/iscrizione-membri.pdf",
  },
  partnerDossierPdfUrl: "/documents/partner-atls.pdf",
  training: {
    day: { it: "Ogni giovedì", de: "Jeden Donnerstag" } satisfies LocalizedText,
    time: "18:30-20:00",
    youthAge: { it: "8-15 anni", de: "8-15 Jahre" } satisfies LocalizedText,
    activeAge: { it: "16 anni e oltre", de: "Ab 16 Jahren" } satisfies LocalizedText,
    sawdustArea: { it: "Circa 60 m² di segatura", de: "Rund 60 m² Sägemehlplatz" } satisfies LocalizedText,
    sawdustAreaShort: "60 m²",
    facilities: {
      it: "Spogliatoi e servizi igienici",
      de: "Umkleideräume und sanitäre Anlagen",
    } satisfies LocalizedText,
    venue: {
      name: "CMFG Arena",
      street: "Via Ciossa 5",
      city: "6806 Sigirino · Monteceneri",
      shortHeadline: "Via Ciossa, Sigirino",
      googleMapsSearchUrl:
        "https://www.google.com/maps/search/?api=1&query=CMFG+Arena+Via+Ciossa+5+6806+Sigirino",
      googleMapsEmbedUrl:
        "https://www.google.com/maps?q=CMFG%20Arena%20Via%20Ciossa%205%206806%20Sigirino&output=embed",
    },
  },
  matSpecs: [
    {
      label: { it: "Diametro esterno", de: "Aussendurchmesser" },
      value: { it: "7,0 m", de: "7.0 m" },
    },
    {
      label: { it: "Area di lotta interna", de: "Innenfläche" },
      value: { it: "5,0 m", de: "5.0 m" },
    },
    {
      label: { it: "Larghezza ingresso", de: "Einstiegsbreite" },
      value: { it: "2,8 m", de: "2.8 m" },
    },
    {
      label: { it: "Impiego", de: "Einsatz" },
      value: {
        it: "Scuole, feste di paese, fiere, giornate sportive",
        de: "Schulen, Dorffeste, Messen, Sporttage",
      },
    },
  ] satisfies Array<{ label: LocalizedText; value: LocalizedText }>,
  photoCredits: {
    it: "Archivio ATLS · Digitalflow (shooting palestra Sigirino) · RSI Archivi (Sementina 1971) · SRF Archiv · ESV / documentazione federale.",
    de: "Archiv TKSV · Digitalflow (Shooting Schwinghalle Sigirino) · RSI-Archiv (Sementina 1971) · SRF-Archiv · ESV / Verbandsdokumentation.",
  } satisfies LocalizedText,
};
