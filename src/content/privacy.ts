import type { Locale } from "@/types/locale";

export interface PrivacySection {
  heading: string;
  paragraphs: string[];
}

export interface PrivacyContent {
  title: string;
  lead: string;
  sections: PrivacySection[];
  googlePrivacyUrl: string;
  googlePrivacyLabel: string;
}

export const privacyContent: Record<Locale, PrivacyContent> = {
  it: {
    title: "Privacy",
    lead: "Come trattiamo i dati inviati tramite i formulari e come funzionano i contenuti incorporati su lottasvizzera.ch.",
    sections: [
      {
        heading: "Le informazioni che ci invii",
        paragraphs: [
          "L’Associazione Ticinese di Lotta Svizzera (ATLS) utilizza i dati inseriti nei formulari di iscrizione e di richiesta evento esclusivamente per rispondere alle richieste, gestire le adesioni e organizzare le attività richieste.",
          "I dati vengono trasmessi tramite il servizio email del sito a info@lottasvizzera.ch e non vengono venduti né condivisi con terzi. Nessun pagamento viene effettuato sul sito. Per domande sui tuoi dati o per chiederne la rettifica o la cancellazione scrivi a info@lottasvizzera.ch.",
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
  },
  de: {
    title: "Datenschutz",
    lead: "Wie wir Formulardaten verarbeiten und wie eingebettete Inhalte auf lottasvizzera.ch funktionieren.",
    sections: [
      {
        heading: "Daten aus Formularen",
        paragraphs: [
          "Der Tessiner Kantonal-Schwingerverband (TKSV) verwendet die über das Beitritts- und Anlassformular übermittelten Angaben ausschliesslich zur Beantwortung von Anfragen, zur Verwaltung von Mitgliedschaften und zur Organisation der angefragten Aktivitäten.",
          "Die Angaben werden über den E-Mail-Dienst der Website an info@lottasvizzera.ch übermittelt und nicht an Dritte weitergegeben. Auf der Website werden keine Zahlungen abgewickelt. Für Auskünfte, Berichtigungen oder Löschungen schreibe an info@lottasvizzera.ch.",
        ],
      },
      {
        heading: "Cookies, Schriften und eingebettete Dienste",
        paragraphs: [
          "Diese Website setzt keine Tracking-, Analyse- oder Werbedienste ein. Das einzige gesetzte Cookie speichert die gewählte Sprache (lottasvizzera_lang). Die Schriftarten werden direkt über unsere eigene Domain ausgeliefert, ohne externe Anfragen.",
          "Für eine direkte Nutzung sind die Karte zur CMFG Arena (Seite Training) sowie die Listen im Dokumentenarchiv über externe Dienste von Google (Google Maps und Dokumentenarchiv) eingebunden. Beim Aufruf dieser Seiten verbindet sich der Browser ohne Referrer-Übermittlung mit Google-Servern; es gilt die Datenschutzerklärung von Google.",
        ],
      },
    ],
    googlePrivacyUrl: "https://policies.google.com/privacy?hl=de",
    googlePrivacyLabel: "Datenschutzerklärung von Google",
  },
};
