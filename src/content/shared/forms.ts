import type { Locale, Localized, LocalizedText } from "@/types/locale";
import { clubInfo } from "@/content/data/club";
import { localize } from "@/types/locale";

const { passiveMinChf, supporterMinChf } = clubInfo.membership;

const formsData = {
  requiredNote: {
    it: "I campi contrassegnati con * sono obbligatori.",
    de: "Mit * gekennzeichnete Felder sind Pflichtfelder.",
  },
  submitMembership: {
    it: "Invia richiesta di adesione",
    de: "Beitrittsanfrage senden",
  },
  submitEvent: {
    it: "Invia richiesta evento",
    de: "Anlassanfrage senden",
  },
  submitting: {
    it: "Invio in corso...",
    de: "Wird gesendet...",
  },
  consentPrefix: {
    it: "Confermo i dati inseriti e acconsento al loro trattamento da parte dell’ATLS per gestire questa richiesta. Ho letto l’",
    de: "Ich bestätige die angegebenen Daten und stimme der Verarbeitung durch den TKSV zur Bearbeitung dieser Anfrage zu. Ich habe die ",
  },
  privacyLinkLabel: {
    it: "informativa sulla privacy",
    de: "Datenschutzerklärung",
  },
  consentSuffix: {
    it: ". *",
    de: " gelesen. *",
  },
  successTitle: {
    it: "Richiesta inviata",
    de: "Anfrage gesendet",
  },
  membershipSuccess: {
    it: "La tua richiesta di adesione è stata inviata all’ATLS. La segreteria ti ricontatterà ai recapiti indicati.",
    de: "Deine Beitrittsanfrage wurde an den TKSV übermittelt. Das Sekretariat meldet sich über deine angegebenen Kontaktdaten.",
  },
  eventSuccess: {
    it: "La tua richiesta per l’evento è stata inviata all’ATLS. Ti risponderemo al più presto ai recapiti indicati.",
    de: "Deine Anlassanfrage wurde an den TKSV übermittelt. Wir antworten dir so bald wie möglich.",
  },
  errorTitle: {
    it: "Invio temporaneamente non disponibile",
    de: "Versand momentan nicht möglich",
  },
  errorFallbackIntro: {
    it: "Non è stato possibile inviare automaticamente la richiesta. I tuoi dati sono ancora nel formulario: puoi aprire l’email già compilata oppure copiare il testo.",
    de: "Die Anfrage konnte nicht automatisch gesendet werden. Deine Angaben bleiben im Formular erhalten: Du kannst die vorbereitete E-Mail öffnen oder den Text kopieren.",
  },
  openMailtoLabel: {
    it: "Apri email precompilata",
    de: "Vorbereitete E-Mail öffnen",
  },
  copyTextLabel: {
    it: "Copia il testo",
    de: "Text kopieren",
  },
  copiedLabel: {
    it: "Testo copiato",
    de: "Text kopiert",
  },
  validationSummary: {
    it: "Controlla i campi evidenziati prima di inviare.",
    de: "Bitte prüfe die markierten Felder vor dem Absenden.",
  },
  fields: {
    memberTypeLegend: {
      it: "Tipo di adesione *",
      de: "Art der Mitgliedschaft *",
    },
    memberTypePassive: {
      it: `Membro passivo · da ${passiveMinChf} CHF / anno`,
      de: `Passivmitglied · ab ${passiveMinChf} CHF / Jahr`,
    },
    memberTypeSupporter: {
      it: `Sostenitore · da ${supporterMinChf} CHF / anno`,
      de: `Gönner · ab ${supporterMinChf} CHF / Jahr`,
    },
    quota: {
      it: "Contributo annuale (CHF) *",
      de: "Jahresbeitrag (CHF) *",
    },
    quotaHint: {
      it: `Importo minimo ${passiveMinChf} CHF per membro passivo, ${supporterMinChf} CHF per sostenitore.`,
      de: `Mindestbeitrag ${passiveMinChf} CHF für Passivmitglieder, ${supporterMinChf} CHF für Gönner.`,
    },
    firstName: { it: "Nome *", de: "Vorname *" },
    lastName: { it: "Cognome *", de: "Nachname *" },
    street: { it: "Via e numero *", de: "Strasse und Hausnummer *" },
    postalCode: { it: "CAP *", de: "PLZ *" },
    city: { it: "Luogo *", de: "Ort *" },
    birthDate: { it: "Data di nascita (opzionale)", de: "Geburtsdatum (optional)" },
    phone: { it: "Telefono (opzionale)", de: "Telefon (optional)" },
    eventPhone: { it: "Telefono *", de: "Telefon *" },
    email: { it: "Email *", de: "E-Mail *" },
    eventName: { it: "Nome o tipo di evento *", de: "Name oder Art des Anlasses *" },
    eventNamePlaceholder: {
      it: "Es. festa di paese, fiera, giornata sportiva scolastica",
      de: "z. B. Dorffest, Messe, Schulsporttag",
    },
    eventDate: { it: "Data dell’evento *", de: "Datum des Anlasses *" },
    eventTime: { it: "Orario indicativo *", de: "Ungefähre Uhrzeit *" },
    eventTimePlaceholder: { it: "Es. 14:00-17:00", de: "z. B. 14:00-17:00" },
    eventLocation: { it: "Luogo e indirizzo *", de: "Ort und Adresse *" },
    eventDuration: { it: "Durata desiderata *", de: "Gewünschte Dauer *" },
    eventDurationPlaceholder: {
      it: "Es. 2 ore, mezza giornata",
      de: "z. B. 2 Stunden, halber Tag",
    },
    eventAudience: {
      it: "Pubblico previsto (opzionale)",
      de: "Erwartete Teilnehmendenzahl (optional)",
    },
    eventAudiencePlaceholder: {
      it: "Es. 80 persone, famiglie o classi",
      de: "z. B. 80 Personen, Familien oder Klassen",
    },
    eventNotes: { it: "Informazioni e richieste *", de: "Informationen und Wünsche *" },
    eventNotesPlaceholder: {
      it: "Descrivi l’evento, lo spazio disponibile (min. 7×7 m per il tappetone) e ciò che vorresti proporre.",
      de: "Beschreibe den Anlass, den verfügbaren Platz (mind. 7×7 m für die Matte) und dein gewünschtes Angebot.",
    },
  },
  errors: {
    required: {
      it: "Questo campo è obbligatorio.",
      de: "Dieses Feld ist erforderlich.",
    },
    invalidEmail: {
      it: "Inserisci un indirizzo email valido (con @).",
      de: "Bitte gib eine gültige E-Mail-Adresse (mit @) ein.",
    },
    invalidQuotaPassive: {
      it: `Il contributo minimo per membro passivo è ${passiveMinChf} CHF.`,
      de: `Der Mindestbeitrag für Passivmitglieder beträgt ${passiveMinChf} CHF.`,
    },
    invalidQuotaSupporter: {
      it: `Il contributo minimo per sostenitore è ${supporterMinChf} CHF.`,
      de: `Der Mindestbeitrag für Gönner beträgt ${supporterMinChf} CHF.`,
    },
    consentRequired: {
      it: "Conferma il consenso al trattamento dei dati per continuare.",
      de: "Bitte bestätige die Einwilligung zur Datenverarbeitung.",
    },
    tooLong: {
      it: "Il testo supera la lunghezza massima consentita.",
      de: "Der Text überschreitet die zulässige Länge.",
    },
  },
} satisfies {
  requiredNote: LocalizedText;
  submitMembership: LocalizedText;
  submitEvent: LocalizedText;
  submitting: LocalizedText;
  consentPrefix: LocalizedText;
  privacyLinkLabel: LocalizedText;
  consentSuffix: LocalizedText;
  successTitle: LocalizedText;
  membershipSuccess: LocalizedText;
  eventSuccess: LocalizedText;
  errorTitle: LocalizedText;
  errorFallbackIntro: LocalizedText;
  openMailtoLabel: LocalizedText;
  copyTextLabel: LocalizedText;
  copiedLabel: LocalizedText;
  validationSummary: LocalizedText;
  fields: Record<string, LocalizedText>;
  errors: Record<string, LocalizedText>;
};

export type FormsContent = Localized<typeof formsData>;

export function getFormsContent(locale: Locale): FormsContent {
  return localize(formsData, locale);
}
