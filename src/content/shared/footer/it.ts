import type { FooterContent } from "./schema";
import { clubInfo } from "@/content/data/club";

const { passiveMinChf } = clubInfo.membership;

export const footerIt = {
  closingLabel: "Sostieni la lotta svizzera in Ticino",
  closingTitle: "Ci vediamo nella segatura.",
  closingBody: `Non serve lottare per far parte dell’ATLS: con un contributo da ${passiveMinChf} CHF all’anno sostieni i giovani lottatori e la diffusione di questo sport sul territorio.`,
  closingCta: "Diventa membro",
  closingSecondary: "Contattaci",
  exploreHeading: "Scopri lo sport",
  associationHeading: "Associazione",
  federationsHeading: "Federazioni",
  contactsHeading: "Contatti",
  gsLinkLead: "Gioventù+Sport · Lotta",
  gsLinkTail: "svizzera",
  instagramLabel: "Instagram",
  privacyLabel: "Privacy",
  creditsLabel: "Crediti fotografici",
  copyright: `© 2026 ${clubInfo.acronym.it}`,
} satisfies FooterContent;
