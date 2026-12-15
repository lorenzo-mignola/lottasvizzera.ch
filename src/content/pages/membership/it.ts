import type { MembershipPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";
import { getCommitteeMember } from "@/content/data/committee";
import { membershipMedia } from "./schema";

const { passiveMinChf, supporterMinChf } = clubInfo.membership;
const secretary = getCommitteeMember("caterina");

export const membershipIt = {
  meta: {
    title: "Diventa membro ATLS · Sostieni la lotta svizzera in Ticino",
    description: `Sostieni la lotta svizzera e gli allenamenti gratuiti in Ticino come membro passivo da ${passiveMinChf} CHF o sostenitore da ${supporterMinChf} CHF all’anno.`,
    ogImage: {
      url: membershipMedia.friendship,
      alt: "Comunità e amicizia nell'Associazione Ticinese di Lotta Svizzera",
    },
  },
  label: "Diventa membro",
  title: "Entra a far parte dell’ATLS.",
  lead: "Non serve entrare nel cerchio per sostenere la lotta svizzera. Diventa membro passivo o sostenitore e aiuta a far crescere questo sport in Ticino.",
  image: {
    src: membershipMedia.friendship,
    alt: "Comunità e amicizia nella palestra di lotta svizzera ATLS",
  },
  valueHeading: "Un piccolo gesto, ogni anno",
  valueBody1: `Da ${passiveMinChf} CHF all’anno ricevi l’invito all’assemblea generale e rimani aggiornato sulle attività e sulle feste di lotta svizzera. Il tuo contributo permette di mantenere gratuiti gli allenamenti per i giovani e gli attivi.`,
  valueBody2: "Dopo l’invio della richiesta, la segreteria ti ricontatterà per confermare l’adesione e indicarti come versare il contributo annuale.",
  contactLabel: "Il tuo riferimento",
  contactRole: `${secretary.name} · ${secretary.role.it}`,
  pdfHintPrefix: "Preferisci firmare il modulo cartaceo? ",
  pdfLinkLabel: "Scarica il modulo PDF originale",
  pdfHintSuffix: " e invialo alla segreteria.",
} satisfies MembershipPageContent;
