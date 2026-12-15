import type { EventsPageContent } from "./schema";
import { eventsMedia } from "./schema";

export const eventsDe = {
  meta: {
    title: "Schwingvorführungen & Schwingmatte im Tessin · TKSV",
    description: "Live-Vorführungen und Schnupperschwingen mit unserer 7-Meter-Schwingmatte für Schulen, Dorffeste, Messen und Sporttage im Kanton Tessin.",
    ogImage: {
      url: eventsMedia.mat,
      alt: "Aufblasbare TKSV-Schwingmatte bei einer Schwingvorführung",
    },
  },
  label: "Anlässe und Vorführungen",
  title: "Wir bringen das Schwingen an deinen Anlass oder in die Schule.",
  lead: "Ob Dorffest, Messe oder Schulsporttag: Gerne zeigen wir das Schwingen vor Ort und lassen dein Publikum selbst erste Griffe ausprobieren.",
  whatWeOfferHeading: "Eine Tradition zum Ausprobieren ausserhalb der Halle",
  whatWeOfferBody: "Seit 2024 verfügen wir über eine aufblasbare Schwingmatte, mit der wir Vorführungen und Schnuppertrainings sicher im Freien oder in Turnhallen durchführen können.",
  points: [
    "Schwingvorführungen mit unseren Athleten",
    "Betreutes Schnupperschwingen für Kinder, Jugendliche und Erwachsene",
    "Präsenz an Schulen, Dorffesten, Messen und Sporttagen",
  ],
  image: {
    src: eventsMedia.mat,
    alt: "Aufblasbare TKSV-Schwingmatte bei einer Veranstaltung",
  },
  specsHeading: "Technische Angaben zur Schwingmatte",
  formHeading: "Informationen für deinen Anlass anfragen",
  formIntro: "Nenne uns Datum, Ort und Dauer: Gemeinsam prüfen wir Verfügbarkeit und die passende Form. Die Anfrage ist noch keine verbindliche Reservation.",
} satisfies EventsPageContent;
