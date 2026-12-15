import type { MembershipPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { membershipMedia } from "./schema";

const { passiveMinChf, supporterMinChf } = clubInfo.membership;
const secretary = getCommitteeMember("caterina");

export const membershipDe = {
  meta: {
    title: "Mitglied werden beim TKSV · Schwingen im Tessin fördern",
    description: `Unterstütze das Schwingen und das kostenlose Training im Tessin als Passivmitglied ab ${passiveMinChf} CHF oder als Gönner ab ${supporterMinChf} CHF pro Jahr.`,
    ogImage: {
      url: membershipMedia.friendship,
      alt: "Gemeinschaft und Freundschaft beim Tessiner Kantonal-Schwingerverband",
    },
  },
  label: "Mitglied werden",
  title: "Werde Teil des TKSV.",
  lead: "Du musst nicht selbst in den Sägemehlring steigen, um das Schwingen zu unterstützen. Werde Passivmitglied oder Gönner.",
  image: {
    src: membershipMedia.friendship,
    alt: "Gemeinschaft und Freundschaft in der TKSV-Schwinghalle",
  },
  valueHeading: "Ein kleiner Beitrag, jedes Jahr",
  valueBody1: `Ab ${passiveMinChf} CHF pro Jahr erhältst du die Einladung zur Generalversammlung und bleibst über das Schwingen im Tessin informiert. Dein Beitrag hält das Training für Jung- und Aktivschwinger kostenlos.`,
  valueBody2: "Nach deiner Anfrage meldet sich das Sekretariat bei dir, um den Beitritt abzuschliessen und die Zahlungsinformationen zu senden.",
  contactLabel: "Deine Ansprechperson",
  contactRole: `${secretary.name} · ${secretary.role.de}`,
  pdfHintPrefix: "Möchtest du lieber das Papierformular ausfüllen? ",
  pdfLinkLabel: "Original-PDF herunterladen (IT)",
  pdfHintSuffix: " und an das Sekretariat senden.",
} satisfies MembershipPageContent;
