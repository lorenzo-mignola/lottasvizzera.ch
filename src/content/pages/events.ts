import type { Locale, Localized } from "@/types/locale";
import { localize } from "@/types/locale";

const eventsPageData = {
  meta: {
    title: {
      it: "Eventi di lotta svizzera e tappetone in Ticino · ATLS",
      de: "Schwingvorführungen & Schwingmatte im Tessin · TKSV",
    },
    description: {
      it: "Dimostrazioni dal vivo e prove guidate di lotta svizzera con il tappetone gonfiabile da 7 m per scuole, feste di paese e fiere in Ticino.",
      de: "Live-Vorführungen und Schnupperschwingen mit unserer 7-Meter-Schwingmatte für Schulen, Dorffeste, Messen und Sporttage im Kanton Tessin.",
    },
    ogImage: {
      url: "/images/site/tappetone.webp",
      alt: {
        it: "Tappetone gonfiabile ATLS durante un evento dimostrativo di lotta svizzera",
        de: "Aufblasbare TKSV-Schwingmatte bei einer Schwingvorführung",
      },
    },
  },
  label: { it: "Eventi dimostrativi", de: "Anlässe und Vorführungen" },
  title: {
    it: "Portiamo la lotta alla tua festa o a scuola.",
    de: "Wir bringen das Schwingen an deinen Anlass oder in die Schule.",
  },
  lead: {
    it: "Una festa di paese, una fiera o una giornata sportiva scolastica: partecipiamo agli eventi del territorio per mostrare e far provare la lotta svizzera dal vivo.",
    de: "Ob Dorffest, Messe oder Schulsporttag: Gerne zeigen wir das Schwingen vor Ort und lassen dein Publikum selbst erste Griffe ausprobieren.",
  },
  whatWeOfferHeading: {
    it: "Una tradizione da provare fuori dalla palestra",
    de: "Eine Tradition zum Ausprobieren ausserhalb der Halle",
  },
  whatWeOfferBody: {
    it: "Dal 2024 disponiamo di un tappetone gonfiabile pensato per portare dimostrazioni e prove in piena sicurezza anche all’aperto o in palestra scolastica.",
    de: "Seit 2024 verfügen wir über eine aufblasbare Schwingmatte, mit der wir Vorführungen und Schnuppertrainings sicher im Freien oder in Turnhallen durchführen können.",
  },
  points: [
    {
      it: "Dimostrazioni di lotta svizzera con i nostri atleti",
      de: "Schwingvorführungen mit unseren Athleten",
    },
    {
      it: "Prove guidate per bambini, ragazzi e adulti",
      de: "Betreutes Schnupperschwingen für Kinder, Jugendliche und Erwachsene",
    },
    {
      it: "Presenza a scuole, feste paesane, fiere e giornate sportive",
      de: "Präsenz an Schulen, Dorffesten, Messen und Sporttagen",
    },
  ],
  image: {
    src: "/images/site/tappetone.webp",
    alt: {
      it: "Tappetone gonfiabile ATLS in uso durante un evento pubblico",
      de: "Aufblasbare TKSV-Schwingmatte bei einer Veranstaltung",
    },
  },
  specsHeading: {
    it: "Caratteristiche tecniche del tappetone",
    de: "Technische Angaben zur Schwingmatte",
  },
  formHeading: {
    it: "Richiedi informazioni per il tuo evento",
    de: "Informationen für deinen Anlass anfragen",
  },
  formIntro: {
    it: "Indica data, luogo e durata: valuteremo insieme disponibilità e formula più adatta. La richiesta non costituisce una prenotazione vincolante.",
    de: "Nenne uns Datum, Ort und Dauer: Gemeinsam prüfen wir Verfügbarkeit und die passende Form. Die Anfrage ist noch keine verbindliche Reservation.",
  },
};

export type EventsPageContent = Localized<typeof eventsPageData>;

export function getEventsPageContent(locale: Locale): EventsPageContent {
  return localize(eventsPageData, locale);
}
