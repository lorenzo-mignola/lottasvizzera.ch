import type { FooterContent } from "./schema";
import { clubInfo } from "@/content/data/club";

const { passiveMinChf } = clubInfo.membership;

export const footerDe = {
  closingLabel: "Schwingen im Tessin unterstützen",
  closingTitle: "Wir sehen uns im Sägemehl.",
  closingBody: `Du musst nicht selbst schwingen, um Teil des TKSV zu sein: Ab ${passiveMinChf} CHF pro Jahr unterstützt du den Nachwuchs und die Verbreitung unseres Sports im Tessin.`,
  closingCta: "Mitglied werden",
  closingSecondary: "Kontakt aufnehmen",
  exploreHeading: "Sport entdecken",
  associationHeading: "Verein",
  federationsHeading: "Verbände",
  contactsHeading: "Kontakt",
  gsLinkLead: "Jugend+Sport ·",
  gsLinkTail: "Schwingen",
  instagramLabel: "Instagram",
  privacyLabel: "Datenschutz",
  creditsLabel: "Bildnachweise",
  copyright: `© 2026 ${clubInfo.acronym.de}`,
} satisfies FooterContent;
