import type { Locale, Localized, LocalizedText } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { localize } from "@/types/locale";

const { passiveMinChf } = clubInfo.membership;

const footerData = {
  closingLabel: {
    it: "Sostieni la lotta svizzera in Ticino",
    de: "Schwingen im Tessin unterstützen",
  },
  closingTitle: {
    it: "Ci vediamo nella segatura.",
    de: "Wir sehen uns im Sägemehl.",
  },
  closingBody: {
    it: `Non serve lottare per far parte dell’ATLS: con un contributo da ${passiveMinChf} CHF all’anno sostieni i giovani lottatori e la diffusione di questo sport sul territorio.`,
    de: `Du musst nicht selbst schwingen, um Teil des TKSV zu sein: Ab ${passiveMinChf} CHF pro Jahr unterstützt du den Nachwuchs und die Verbreitung unseres Sports im Tessin.`,
  },
  closingCta: { it: "Diventa membro", de: "Mitglied werden" },
  closingSecondary: { it: "Contattaci", de: "Kontakt aufnehmen" },
  exploreHeading: { it: "Scopri lo sport", de: "Sport entdecken" },
  associationHeading: { it: "Associazione", de: "Verein" },
  federationsHeading: { it: "Federazioni", de: "Verbände" },
  contactsHeading: { it: "Contatti", de: "Kontakt" },
  gsLinkLead: { it: "Gioventù+Sport · Lotta", de: "Jugend+Sport ·" },
  gsLinkTail: { it: "svizzera", de: "Schwingen" },
  instagramLabel: { it: "Instagram", de: "Instagram" },
  privacyLabel: { it: "Privacy", de: "Datenschutz" },
  creditsLabel: { it: "Crediti fotografici", de: "Bildnachweise" },
  copyright: {
    it: `© 2026 ${clubInfo.acronym.it}`,
    de: `© 2026 ${clubInfo.acronym.de}`,
  },
} satisfies Record<string, LocalizedText>;

export type FooterContent = Localized<typeof footerData>;

export function getFooterContent(locale: Locale): FooterContent {
  return localize(footerData, locale);
}
