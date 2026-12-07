import type { CommitteeMemberId } from "@/content/data/committee";
import type { Locale, Localized, LocalizedText } from "@/types/locale";
import {
  getCommitteeEmailDisplay,
  getCommitteeMailtoHref,
  getCommitteeMember,
} from "@/content/data/committee";
import { localize } from "@/types/locale";

interface ContactReferentConfig {
  topic: LocalizedText;
  memberId: CommitteeMemberId;
}

const referentConfigs: ContactReferentConfig[] = [
  {
    topic: {
      it: "Allenamenti e prima prova",
      de: "Training und Schnuppern",
    },
    memberId: "robin",
  },
  {
    topic: {
      it: "Iscrizioni e segreteria",
      de: "Mitgliedschaft und Sekretariat",
    },
    memberId: "caterina",
  },
  {
    topic: {
      it: "Partner e sponsorizzazioni",
      de: "Partner und Sponsoring",
    },
    memberId: "boris",
  },
  {
    topic: {
      it: "Presidenza",
      de: "Präsidium",
    },
    memberId: "loris",
  },
];

const contactsPageData = {
  meta: {
    title: {
      it: "Contatti ATLS · Allenamenti, iscrizioni ed eventi in Ticino",
      de: "Kontakt TKSV · Training, Mitgliedschaft & Anlässe",
    },
    description: {
      it: "Scrivi all’ATLS o contatta direttamente i referenti per una prova gratuita a Sigirino, iscrizioni, eventi dimostrativi e partnership.",
      de: "Schreibe dem TKSV oder kontaktiere direkt unsere Ansprechpersonen für ein Schnuppertraining in Sigirino, Mitgliedschaft, Anlässe und Partner.",
    },
    ogImage: {
      url: "/images/site/stretta-di-mano.webp",
      alt: {
        it: "Stretta di mano fra due lottatori prima dell'incontro",
        de: "Handschlag zweier Schwinger vor dem Gang",
      },
    },
  },
  label: { it: "Contatti", de: "Kontakt" },
  title: {
    it: "Scrivici o vieni a trovarci.",
    de: "Schreib uns oder komm vorbei.",
  },
  lead: {
    it: "Vuoi provare un allenamento, sostenere l’associazione o organizzare un evento dimostrativo? Scrivici e ti indirizziamo subito alla persona giusta.",
    de: "Möchtest du ein Probetraining besuchen, uns unterstützen oder einen Anlass organisieren? Schreib uns: Wir verbinden dich direkt mit der richtigen Person.",
  },
  directEmailLabel: { it: "Email generale", de: "Allgemeine E-Mail" },
  referentsHeading: {
    it: "Referenti per tema",
    de: "Ansprechpersonen nach Thema",
  },
  allCommitteeCta: {
    it: "Vedi tutto il Comitato",
    de: "Gesamten Vorstand ansehen",
  },
  image: {
    src: "/images/site/stretta-di-mano.webp",
    alt: {
      it: "Stretta di mano fra due lottatori prima dell’incontro",
      de: "Handschlag zweier Schwinger vor dem Gang",
    },
  },
  venueHeading: { it: "Sede di allenamento", de: "Trainingshalle" },
  venueCta: {
    it: "Orari, mappa e accesso",
    de: "Zeiten, Karte und Anreise",
  },
  socialHeading: { it: "Seguici", de: "Folge uns" },
  instagramCta: { it: "ATLS su Instagram", de: "TKSV auf Instagram" },
};

export interface ContactReferent {
  topic: string;
  person: string;
  role: string;
  email: string;
  emailHref: string;
  phone?: string;
}

export type ContactsPageContent = Localized<typeof contactsPageData> & {
  referents: ContactReferent[];
};

export function getContactsPageContent(locale: Locale): ContactsPageContent {
  const referents: ContactReferent[] = referentConfigs.map(({ topic, memberId }) => {
    const member = getCommitteeMember(memberId);
    return {
      topic: topic[locale],
      person: member.name,
      role: member.role[locale],
      email: getCommitteeEmailDisplay(member),
      emailHref: getCommitteeMailtoHref(member, locale),
      phone: member.phone,
    };
  });

  return {
    ...localize(contactsPageData, locale),
    referents,
  };
}
