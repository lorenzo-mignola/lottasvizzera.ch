import type { Locale, Localized } from "@/types/locale";
import { localize } from "@/types/locale";

const partnersPageData = {
  meta: {
    title: {
      it: "Partner e sponsor della lotta svizzera in Ticino · ATLS",
      de: "Partner und Sponsoren im Tessiner Schwingsport · TKSV",
    },
    description: {
      it: "Sponsor principale, aziende sostenitrici e dossier partner per sostenere i giovani lottatori e l’attività dell’ATLS in Ticino.",
      de: "Hauptsponsor, unterstützende Unternehmen und Partner-Dossier zur Förderung des Nachwuchses und des Schwingens im Kanton Tessin.",
    },
  },
  label: { it: "Partner e sponsor", de: "Partner und Sponsoren" },
  title: {
    it: "Il sostegno che fa crescere lo sport.",
    de: "Unterstützung, die unseren Sport weiterbringt.",
  },
  lead: {
    it: "I nostri partner sono parte della vita dell’associazione. Il loro contributo sostiene i giovani, la palestra e la diffusione della lotta svizzera in Ticino.",
    de: "Unsere Partner gehören zum Vereinsleben. Ihr Beitrag ermöglicht die Nachwuchsförderung, den Betrieb der Halle und die Verbreitung des Schwingens im Tessin.",
  },
  mainSponsorsHeading: { it: "Sponsor principale", de: "Hauptsponsor" },
  visitWebsite: { it: "Visita il sito", de: "Website besuchen" },
  supportersHeading: {
    it: "Aziende sostenitrici",
    de: "Unterstützende Unternehmen",
  },
  becomePartnerLabel: {
    it: "Costruiamo qualcosa insieme",
    de: "Gemeinsam etwas aufbauen",
  },
  becomePartnerHeading: {
    it: "Diventa nostro partner",
    de: "Werde unser Partner",
  },
  becomePartnerBody: {
    it: "Aiutaci a far crescere i giovani e a dare un futuro alla lotta svizzera in Ticino. Dalle attività in palestra alle gare e agli eventi, costruiamo una collaborazione vicina alla tua realtà e ai valori del nostro sport.",
    de: "Hilf uns, den Nachwuchs zu fördern und dem Schwingen im Tessin eine Zukunft zu geben. Vom Training über Schwingfeste bis zu Anlässen finden wir eine passende Partnerschaft.",
  },
  dossierCta: {
    it: "Scarica il dossier partner (PDF)",
    de: "Partner-Dossier herunterladen (PDF, IT)",
  },
  contactLabel: {
    it: "Referente partner",
    de: "Ansprechpartner für Partner",
  },
};

export type PartnersPageContent = Localized<typeof partnersPageData>;

export function getPartnersPageContent(locale: Locale): PartnersPageContent {
  return localize(partnersPageData, locale);
}
