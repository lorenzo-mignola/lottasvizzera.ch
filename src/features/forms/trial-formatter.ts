import type { FormattedMail } from "./formatters";
import type { TrialPayload } from "./schema";
import type { Locale } from "@/types/locale";

const TRIAL_LABELS: Record<Locale, {
  subjectPrefix: string;
  intro: string;
  participant: string;
  ageGroup: string;
  ageGroups: Record<TrialPayload["ageGroup"], string>;
  contactMethod: string;
  contactMethods: Record<TrialPayload["contactMethod"], string>;
  preferredDate: string;
  phone: string;
  notes: string;
  language: string;
}> = {
  it: {
    subjectPrefix: "Richiesta prova allenamento ATLS",
    intro: "Nuova richiesta di prova allenamento da lottasvizzera.ch",
    participant: "Nome partecipante / referente",
    ageGroup: "Fascia d’età",
    ageGroups: { youth: "Giovani (8-15 anni)", adult: "Attivi (16+)" },
    contactMethod: "Contatto preferito",
    contactMethods: { phone: "Telefono", email: "Email" },
    preferredDate: "Giovedì preferito",
    phone: "Telefono",
    notes: "Note",
    language: "Lingua",
  },
  de: {
    subjectPrefix: "Schnuppertraining-Anfrage TKSV",
    intro: "Neue Anmeldung für ein Schnuppertraining über lottasvizzera.ch",
    participant: "Name Teilnehmende / Kontaktperson",
    ageGroup: "Altersgruppe",
    ageGroups: { youth: "Jungschwinger (8-15 Jahre)", adult: "Aktivschwinger (16+)" },
    contactMethod: "Bevorzugter Kontakt",
    contactMethods: { phone: "Telefon", email: "E-Mail" },
    preferredDate: "Bevorzugter Donnerstag",
    phone: "Telefon",
    notes: "Bemerkungen",
    language: "Sprache",
  },
};

export function formatTrialText(data: TrialPayload): FormattedMail {
  const labels = TRIAL_LABELS[data.locale];
  const lines = [
    labels.intro,
    "",
    `${labels.participant}: ${data.participantName}`,
    `${labels.ageGroup}: ${labels.ageGroups[data.ageGroup]}`,
    `${labels.contactMethod}: ${labels.contactMethods[data.contactMethod]}`,
    data.preferredDate
      ? `${labels.preferredDate}: ${data.preferredDate}`
      : null,
    data.phone
      ? `${labels.phone}: ${data.phone}`
      : null,
    data.email
      ? `Email: ${data.email}`
      : null,
    `${labels.language}: ${data.locale.toUpperCase()}`,
    data.notes
      ? `\n${labels.notes}:\n${data.notes}`
      : null,
  ].filter((line): line is string => line !== null);

  return {
    subject: `${labels.subjectPrefix} — ${data.participantName}`,
    body: lines.join("\n"),
  };
}
