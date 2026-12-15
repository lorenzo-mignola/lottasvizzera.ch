import type { EventsPageContent } from "./schema";
import { eventsMedia } from "./schema";

export const eventsIt = {
  meta: {
    title: "Eventi di lotta svizzera e tappetone in Ticino · ATLS",
    description: "Dimostrazioni dal vivo e prove guidate di lotta svizzera con il tappetone gonfiabile da 7 m per scuole, feste di paese e fiere in Ticino.",
    ogImage: {
      url: eventsMedia.mat,
      alt: "Tappetone gonfiabile ATLS durante un evento dimostrativo di lotta svizzera",
    },
  },
  label: "Eventi dimostrativi",
  title: "Portiamo la lotta alla tua festa o a scuola.",
  lead: "Una festa di paese, una fiera o una giornata sportiva scolastica: partecipiamo agli eventi del territorio per mostrare e far provare la lotta svizzera dal vivo.",
  whatWeOfferHeading: "Una tradizione da provare fuori dalla palestra",
  whatWeOfferBody: "Dal 2024 disponiamo di un tappetone gonfiabile pensato per portare dimostrazioni e prove in piena sicurezza anche all’aperto o in palestra scolastica.",
  points: [
    "Dimostrazioni di lotta svizzera con i nostri atleti",
    "Prove guidate per bambini, ragazzi e adulti",
    "Presenza a scuole, feste paesane, fiere e giornate sportive",
  ],
  image: {
    src: eventsMedia.mat,
    alt: "Tappetone gonfiabile ATLS in uso durante un evento pubblico",
  },
  specsHeading: "Caratteristiche tecniche del tappetone",
  formHeading: "Richiedi informazioni per il tuo evento",
  formIntro: "Indica data, luogo e durata: valuteremo insieme disponibilità e formula più adatta. La richiesta non costituisce una prenotazione vincolante.",
} satisfies EventsPageContent;
