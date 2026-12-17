import type { ContactsPageContent } from "./schema";
import { buildContactReferents, contactsMedia } from "./schema";

export const contactsDe = {
  meta: {
    title: "Kontakt TKSV · Training, Mitgliedschaft & Anlässe",
    description: "Schreibe dem TKSV oder kontaktiere direkt unsere Ansprechpersonen für ein Schnuppertraining in Sigirino, Mitgliedschaft, Anlässe und Partner.",
    ogImage: {
      url: contactsMedia.handshake,
      alt: "Handschlag zweier Schwinger vor dem Gang",
    },
  },
  label: "Kontakt",
  title: "Schreib uns oder komm vorbei.",
  lead: "Möchtest du ein Schnuppertraining besuchen, uns unterstützen oder einen Anlass organisieren? Schreib uns: Wir verbinden dich direkt mit der richtigen Person.",
  directEmailLabel: "Allgemeine E-Mail",
  referentsHeading: "Ansprechpersonen nach Thema",
  allCommitteeCta: "Gesamten Vorstand ansehen",
  image: {
    src: contactsMedia.handshake,
    alt: "Handschlag zweier Schwinger vor dem Gang",
  },
  venueHeading: "Trainingshalle",
  venueCta: "Zeiten und Anreise ansehen",
  socialHeading: "Folge uns",
  instagramCta: "TKSV auf Instagram",
  referents: buildContactReferents("de", {
    robin: "Training und Schnuppern",
    caterina: "Mitgliedschaft und Sekretariat",
    boris: "Partner und Sponsoring",
    loris: "Präsidium",
  }),
} satisfies ContactsPageContent;
