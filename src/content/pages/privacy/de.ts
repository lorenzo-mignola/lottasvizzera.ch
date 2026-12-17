import type { PrivacyPageContent } from "./schema";
import { clubInfo } from "@/content/data/club";

export const privacyDe = {
  meta: {
    title: "Datenschutzerklärung und Cookies · TKSV",
    description: "Wie der Tessiner Kantonal-Schwingerverband (TKSV) Formulardaten verarbeitet und wie eingebettete Dienste auf lottasvizzera.ch funktionieren.",
  },
  title: "Datenschutz",
  lead: "Wie wir Formulardaten verarbeiten und wie eingebettete Inhalte auf lottasvizzera.ch funktionieren.",
  sections: [
    {
      heading: "Daten aus Formularen",
      paragraphs: [
        "Der Tessiner Kantonal-Schwingerverband (TKSV) verwendet die über die Formulare für Schnuppertraining, Beitritt und Anlassanfragen übermittelten Angaben ausschliesslich zur Beantwortung von Anfragen, zur Verwaltung von Mitgliedschaften und zur Organisation der angefragten Aktivitäten.",
        `Die Angaben werden über den E-Mail-Dienst der Website an ${clubInfo.email} übermittelt und nicht an Dritte weitergegeben. Auf der Website werden keine Zahlungen abgewickelt. Für Auskünfte, Berichtigungen oder Löschungen schreibe an ${clubInfo.email}.`,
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
} satisfies PrivacyPageContent;
