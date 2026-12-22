import type { FooterContent } from "./schema";
import { clubInfo } from "@/content/data/club";

const { passiveMinChf } = clubInfo.membership;

export const footerDe = {
  closingLabel: "Schwingen im Tessin unterstützen",
  closingTitle: "Wir sehen uns im Sägemehl.",
  closingBody: `Du musst nicht selbst schwingen, um Teil des TKSV zu sein: Ab ${passiveMinChf} CHF pro Jahr unterstützt du den Nachwuchs und die Verbreitung unseres Sports im Tessin.`,
  closingCta: "Mitglied werden",
  closingSecondary: "Kontakt aufnehmen",
  trialClosingTitle: "Wir erwarten dich im Sägemehl.",
  trialClosingBody: "Jeden Donnerstag von 18:30 bis 20:00 Uhr in der CMFG Arena Sigirino begrüssen wir Jugendliche ab 8 Jahren und Aktive. Vorkenntnisse braucht es keine: Die Schwinghosen stellen wir.",
  trialClosingCta: "Zum Schnuppertraining",
  trialClosingSecondary: "Ruf uns an",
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
