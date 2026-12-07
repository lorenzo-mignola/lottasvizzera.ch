import type { Locale, Localized } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { localize } from "@/types/locale";

const { passiveMinChf, supporterMinChf } = clubInfo.membership;
const secretary = getCommitteeMember("caterina");

const membershipPageData = {
  meta: {
    title: {
      it: "Diventa membro ATLS · Sostieni la lotta svizzera in Ticino",
      de: "Mitglied werden beim TKSV · Schwingen im Tessin fördern",
    },
    description: {
      it: `Sostieni la lotta svizzera e gli allenamenti gratuiti in Ticino come membro passivo da ${passiveMinChf} CHF o sostenitore da ${supporterMinChf} CHF all’anno.`,
      de: `Unterstütze das Schwingen und das kostenlose Training im Tessin als Passivmitglied ab ${passiveMinChf} CHF oder als Gönner ab ${supporterMinChf} CHF pro Jahr.`,
    },
    ogImage: {
      url: "/images/site/amicizia.webp",
      alt: {
        it: "Comunità e amicizia nell'Associazione Ticinese di Lotta Svizzera",
        de: "Gemeinschaft und Freundschaft beim Tessiner Kantonal-Schwingerverband",
      },
    },
  },
  label: { it: "Diventa membro", de: "Mitglied werden" },
  title: { it: "Entra a far parte dell’ATLS.", de: "Werde Teil des TKSV." },
  lead: {
    it: "Non serve entrare nel cerchio per sostenere la lotta svizzera. Diventa membro passivo o sostenitore e aiuta a far crescere questo sport in Ticino.",
    de: "Du musst nicht selbst in den Sägemehlring steigen, um das Schwingen zu unterstützen. Werde Passivmitglied oder Gönner.",
  },
  image: {
    src: "/images/site/amicizia.webp",
    alt: {
      it: "Comunità e amicizia nella palestra di lotta svizzera ATLS",
      de: "Gemeinschaft und Freundschaft in der TKSV-Schwinghalle",
    },
  },
  valueHeading: {
    it: "Un piccolo gesto, ogni anno",
    de: "Ein kleiner Beitrag, jedes Jahr",
  },
  valueBody1: {
    it: `Da ${passiveMinChf} CHF all’anno ricevi l’invito all’assemblea generale e rimani aggiornato sulle attività e sulle feste di lotta svizzera. Il tuo contributo permette di mantenere gratuiti gli allenamenti per i giovani e gli attivi.`,
    de: `Ab ${passiveMinChf} CHF pro Jahr erhältst du die Einladung zur Generalversammlung und bleibst über das Schwingen im Tessin informiert. Dein Beitrag hält das Training für Jung- und Aktivschwinger kostenlos.`,
  },
  valueBody2: {
    it: "Dopo l’invio della richiesta, la segreteria ti ricontatterà per confermare l’adesione e indicarti come versare il contributo annuale.",
    de: "Nach deiner Anfrage meldet sich das Sekretariat bei dir, um den Beitritt abzuschliessen und die Zahlungsinformationen zu senden.",
  },
  contactLabel: { it: "Il tuo riferimento", de: "Deine Ansprechperson" },
  contactRole: {
    it: `${secretary.name} · ${secretary.role.it}`,
    de: `${secretary.name} · ${secretary.role.de}`,
  },
  pdfHintPrefix: {
    it: "Preferisci firmare il modulo cartaceo? ",
    de: "Möchtest du lieber das Papierformular ausfüllen? ",
  },
  pdfLinkLabel: {
    it: "Scarica il modulo PDF originale",
    de: "Original-PDF herunterladen (IT)",
  },
  pdfHintSuffix: {
    it: " e invialo alla segreteria.",
    de: " und an das Sekretariat senden.",
  },
};

export type MembershipPageContent = Localized<typeof membershipPageData>;

export function getMembershipPageContent(locale: Locale): MembershipPageContent {
  return localize(membershipPageData, locale);
}
