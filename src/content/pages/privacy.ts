import type { Locale, Localized } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { localize } from "@/types/locale";

const privacyPageData = {
  meta: {
    title: {
      it: "Informativa sulla privacy e cookie · ATLS",
      de: "Datenschutzerklärung und Cookies · TKSV",
    },
    description: {
      it: "Come l’Associazione Ticinese di Lotta Svizzera (ATLS) tratta i dati inviati nei formulari e come funzionano i contenuti incorporati su lottasvizzera.ch.",
      de: "Wie der Tessiner Kantonal-Schwingerverband (TKSV) Formulardaten verarbeitet und wie eingebettete Dienste auf lottasvizzera.ch funktionieren.",
    },
  },
  title: { it: "Privacy", de: "Datenschutz" },
  lead: {
    it: "Come trattiamo i dati inviati tramite i formulari e come funzionano i contenuti incorporati su lottasvizzera.ch.",
    de: "Wie wir Formulardaten verarbeiten und wie eingebettete Inhalte auf lottasvizzera.ch funktionieren.",
  },
  sections: [
    {
      heading: {
        it: "Le informazioni che ci invii",
        de: "Daten aus Formularen",
      },
      paragraphs: [
        {
          it: "L’Associazione Ticinese di Lotta Svizzera (ATLS) utilizza i dati inseriti nei formulari di iscrizione e di richiesta evento esclusivamente per rispondere alle richieste, gestire le adesioni e organizzare le attività richieste.",
          de: "Der Tessiner Kantonal-Schwingerverband (TKSV) verwendet die über das Beitritts- und Anlassformular übermittelten Angaben ausschliesslich zur Beantwortung von Anfragen, zur Verwaltung von Mitgliedschaften und zur Organisation der angefragten Aktivitäten.",
        },
        {
          it: `I dati vengono trasmessi tramite il servizio email del sito a ${clubInfo.email} e non vengono venduti né condivisi con terzi. Nessun pagamento viene effettuato sul sito. Per domande sui tuoi dati o per chiederne la rettifica o la cancellazione scrivi a ${clubInfo.email}.`,
          de: `Die Angaben werden über den E-Mail-Dienst der Website an ${clubInfo.email} übermittelt und nicht an Dritte weitergegeben. Auf der Website werden keine Zahlungen abgewickelt. Für Auskünfte, Berichtigungen oder Löschungen schreibe an ${clubInfo.email}.`,
        },
      ],
    },
    {
      heading: {
        it: "Cookie, font e servizi incorporati",
        de: "Cookies, Schriften und eingebettete Dienste",
      },
      paragraphs: [
        {
          it: "Il sito non utilizza strumenti di tracciamento, profilazione o pubblicità. L’unico cookie salvato dal sito ricorda la lingua selezionata (lottasvizzera_lang). I font sono serviti direttamente dal nostro dominio, senza richieste verso server esterni.",
          de: "Diese Website setzt keine Tracking-, Analyse- oder Werbedienste ein. Das einzige gesetzte Cookie speichert die gewählte Sprache (lottasvizzera_lang). Die Schriftarten werden direkt über unsere eigene Domain ausgeliefert, ohne externe Anfragen.",
        },
        {
          it: "Per facilitare la consultazione, la mappa della CMFG Arena (pagina Allenamenti) e gli elenchi dell’Archivio documenti sono incorporati tramite servizi esterni di Google (Google Maps e archivio documenti). Caricando queste pagine il browser si collega ai server di Google senza inviare il referrer della pagina; si applica l’informativa sulla privacy di Google.",
          de: "Für eine direkte Nutzung sind die Karte zur CMFG Arena (Seite Training) sowie die Listen im Dokumentenarchiv über externe Dienste von Google (Google Maps und Dokumentenarchiv) eingebunden. Beim Aufruf dieser Seiten verbindet sich der Browser ohne Referrer-Übermittlung mit Google-Servern; es gilt die Datenschutzerklärung von Google.",
        },
      ],
    },
  ],
  googlePrivacyUrl: {
    it: "https://policies.google.com/privacy?hl=it",
    de: "https://policies.google.com/privacy?hl=de",
  },
  googlePrivacyLabel: {
    it: "Informativa sulla privacy di Google",
    de: "Datenschutzerklärung von Google",
  },
};

export type PrivacyPageContent = Localized<typeof privacyPageData>;

export function getPrivacyPageContent(locale: Locale): PrivacyPageContent {
  return localize(privacyPageData, locale);
}
