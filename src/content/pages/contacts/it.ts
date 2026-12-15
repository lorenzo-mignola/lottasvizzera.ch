import type { ContactsPageContent } from "./schema";
import { buildContactReferents, contactsMedia } from "./schema";

export const contactsIt = {
  meta: {
    title: "Contatti ATLS · Allenamenti, iscrizioni ed eventi in Ticino",
    description: "Scrivi all’ATLS o contatta direttamente i referenti per una prova gratuita a Sigirino, iscrizioni, eventi dimostrativi e partnership.",
    ogImage: {
      url: contactsMedia.handshake,
      alt: "Stretta di mano fra due lottatori prima dell'incontro",
    },
  },
  label: "Contatti",
  title: "Scrivici o vieni a trovarci.",
  lead: "Vuoi provare un allenamento, sostenere l’associazione o organizzare un evento dimostrativo? Scrivici e ti indirizziamo subito alla persona giusta.",
  directEmailLabel: "Email generale",
  referentsHeading: "Referenti per tema",
  allCommitteeCta: "Vedi tutto il Comitato",
  image: {
    src: contactsMedia.handshake,
    alt: "Stretta di mano fra due lottatori prima dell’incontro",
  },
  venueHeading: "Sede di allenamento",
  venueCta: "Orari, mappa e accesso",
  socialHeading: "Seguici",
  instagramCta: "ATLS su Instagram",
  referents: buildContactReferents("it", {
    robin: "Allenamenti e prima prova",
    caterina: "Iscrizioni e segreteria",
    boris: "Partner e sponsorizzazioni",
    loris: "Presidenza",
  }),
} satisfies ContactsPageContent;
