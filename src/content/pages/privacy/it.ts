import type { PrivacyPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";

export const privacyIt = {
  meta: {
    title: "Informativa sulla privacy e cookie · ATLS",
    description: "Come l’Associazione Ticinese di Lotta Svizzera (ATLS) tratta i dati inviati nei formulari e come funzionano i contenuti incorporati su lottasvizzera.ch.",
  },
  title: "Privacy",
  lead: "Come trattiamo i dati inviati tramite i formulari e come funzionano i contenuti incorporati su lottasvizzera.ch.",
  sections: [
    {
      heading: "Le informazioni che ci invii",
      paragraphs: [
        "L’Associazione Ticinese di Lotta Svizzera (ATLS) utilizza i dati inseriti nei formulari di prova gratuita, adesione e richiesta evento esclusivamente per rispondere alle richieste, gestire le adesioni e organizzare le attività richieste.",
        `I dati vengono trasmessi tramite il servizio email del sito a ${clubInfo.email} e non vengono venduti né condivisi con terzi. Nessun pagamento viene effettuato sul sito. Per domande sui tuoi dati o per chiederne la rettifica o la cancellazione scrivi a ${clubInfo.email}.`,
      ],
    },
    {
      heading: "Cookie, font e servizi incorporati",
      paragraphs: [
        "Il sito non utilizza strumenti di tracciamento, profilazione o pubblicità. L’unico cookie salvato dal sito ricorda la lingua selezionata (lottasvizzera_lang). I font sono serviti direttamente dal nostro dominio, senza richieste verso server esterni.",
        "Per facilitare la consultazione, la mappa della CMFG Arena (pagina Allenamenti) e gli elenchi dell’Archivio documenti sono incorporati tramite servizi esterni di Google (Google Maps e archivio documenti). Caricando queste pagine il browser si collega ai server di Google senza inviare il referrer della pagina; si applica l’informativa sulla privacy di Google.",
      ],
    },
  ],
  googlePrivacyUrl: "https://policies.google.com/privacy?hl=it",
  googlePrivacyLabel: "Informativa sulla privacy di Google",
} satisfies PrivacyPageContent;
