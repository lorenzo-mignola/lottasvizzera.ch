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
  consentTitle: string;
  consentActiveText: string;
  consentInactiveText: string;
  revokeLabel: string;
  enableLabel: string;
}

export const privacyContent: Record<Locale, PrivacyContent> = {
  it: {
    title: "Privacy",
    lead: "Come trattiamo i dati inviati tramite i formulari e come funzionano i servizi esterni su lottasvizzera.ch.",
    sections: [
      {
        heading: "Le informazioni che ci invii",
        paragraphs: [
          "L'Associazione Ticinese di Lotta Svizzera (ATLS) utilizza i dati inseriti nei formulari di iscrizione e di richiesta evento esclusivamente per rispondere alle richieste, gestire le adesioni e organizzare le attività richieste.",
          "I dati vengono trasmessi tramite il servizio email del sito a info@lottasvizzera.ch e non vengono venduti né condivisi con terzi. Nessun pagamento viene effettuato sul sito. Per domande sui tuoi dati o per chiederne la rettifica o la cancellazione scrivi a info@lottasvizzera.ch.",
        ],
      },
      {
        heading: "Servizi esterni e consenso",
        paragraphs: [
          "La mappa della CMFG Arena (pagina Allenamenti) è fornita da Google Maps e l'Archivio documenti utilizza cartelle incorporate di Google Drive. Entrambi gli embed sono bloccati per impostazione predefinita e vengono caricati soltanto dopo il tuo consenso esplicito, salvato in un cookie tecnico (cookie-consent) valido per 100 giorni.",
          "Quando accetti di caricare Google Maps o Google Drive, il tuo browser stabilisce una connessione diretta ai servizi Google e si applica l'informativa sulla privacy di Google. I font del sito sono invece serviti direttamente dal nostro dominio, senza richieste verso server esterni.",
        ],
      },
    ],
    googlePrivacyUrl: "https://policies.google.com/privacy?hl=it",
    googlePrivacyLabel: "Informativa sulla privacy di Google",
    consentTitle: "Preferenze per i contenuti esterni (Google Maps e Google Drive)",
    consentActiveText:
      "Il caricamento di Google Maps e Google Drive è attualmente attivo su questo browser.",
    consentInactiveText:
      "Il caricamento di Google Maps e Google Drive è attualmente disattivato. Puoi comunque aprire mappa e cartelle direttamente sui siti esterni.",
    revokeLabel: "Disattiva e revoca consenso",
    enableLabel: "Attiva contenuti Google",
  },
  de: {
    title: "Datenschutz",
    lead: "Wie wir Formulardaten verarbeiten und wie externe Dienste auf lottasvizzera.ch funktionieren.",
    sections: [
      {
        heading: "Daten aus Formularen",
        paragraphs: [
          "Der Tessiner Kantonal-Schwingerverband (TKSV) verwendet die über das Beitritts- und Anlassformular übermittelten Angaben ausschliesslich zur Beantwortung von Anfragen, zur Verwaltung von Mitgliedschaften und zur Organisation der angefragten Aktivitäten.",
          "Die Angaben werden über den E-Mail-Dienst der Website an info@lottasvizzera.ch übermittelt und nicht an Dritte weitergegeben. Auf der Website werden keine Zahlungen abgewickelt. Für Auskünfte, Berichtigungen oder Löschungen schreibe an info@lottasvizzera.ch.",
        ],
      },
      {
        heading: "Externe Dienste und Einwilligung",
        paragraphs: [
          "Die Karte zur CMFG Arena (Seite Training) stammt von Google Maps und das Dokumentenarchiv bindet Ordner von Google Drive ein. Beide Einbettungen sind standardmässig blockiert und werden erst nach deiner ausdrücklichen Zustimmung geladen, gespeichert in einem funktionalen Cookie (cookie-consent) für 100 Tage.",
          "Erst nach deiner Zustimmung verbindet sich dein Browser mit Google-Diensten; es gilt die Datenschutzerklärung von Google. Die Schriftarten dieser Website werden direkt von unserer eigenen Domain ausgeliefert, ohne externe Anfragen.",
        ],
      },
    ],
    googlePrivacyUrl: "https://policies.google.com/privacy?hl=de",
    googlePrivacyLabel: "Datenschutzerklärung von Google",
    consentTitle: "Einstellungen für externe Inhalte (Google Maps und Google Drive)",
    consentActiveText:
      "Das Laden von Google Maps und Google Drive ist in diesem Browser derzeit aktiviert.",
    consentInactiveText:
      "Das Laden von Google Maps und Google Drive ist derzeit deaktiviert. Du kannst Karte und Ordner jederzeit direkt extern öffnen.",
    revokeLabel: "Einwilligung widerrufen",
    enableLabel: "Google-Inhalte aktivieren",
  },
};
