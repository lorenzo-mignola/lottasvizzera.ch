import type { EventPayload, MembershipPayload, TrialPayload } from "./schema";
import type { Locale } from "@/types/locale";

export interface FormattedMail {
  subject: string;
  body: string;
}

const MEMBERSHIP_LABELS: Record<Locale, {
  subjectPrefix: string;
  intro: string;
  memberTypes: Record<MembershipPayload["memberType"], string>;
  type: string;
  quota: string;
  name: string;
  address: string;
  birthDate: string;
  phone: string;
  language: string;
}> = {
  it: {
    subjectPrefix: "Richiesta iscrizione ATLS",
    intro: "Nuova richiesta di iscrizione da lottasvizzera.ch",
    memberTypes: {
      passive: "Membro passivo",
      supporter: "Membro sostenitore",
    },
    type: "Tipo di adesione",
    quota: "Quota annua",
    name: "Nome e cognome",
    address: "Indirizzo",
    birthDate: "Data di nascita",
    phone: "Telefono",
    language: "Lingua",
  },
  de: {
    subjectPrefix: "Beitrittsanfrage TKSV",
    intro: "Neue Beitrittsanfrage über lottasvizzera.ch",
    memberTypes: {
      passive: "Passivmitglied",
      supporter: "Gönnermitglied",
    },
    type: "Mitgliedschaft",
    quota: "Jahresbeitrag",
    name: "Name",
    address: "Adresse",
    birthDate: "Geburtsdatum",
    phone: "Telefon",
    language: "Sprache",
  },
};

const EVENT_LABELS: Record<Locale, {
  subjectPrefix: string;
  intro: string;
  event: string;
  date: string;
  time: string;
  location: string;
  duration: string;
  audience: string;
  contact: string;
  phone: string;
  notes: string;
}> = {
  it: {
    subjectPrefix: "Richiesta evento ATLS",
    intro: "Nuova richiesta evento da lottasvizzera.ch",
    event: "Manifestazione",
    date: "Data",
    time: "Orario",
    location: "Luogo",
    duration: "Durata prevista",
    audience: "Pubblico previsto",
    contact: "Referente",
    phone: "Telefono",
    notes: "Descrizione / programma",
  },
  de: {
    subjectPrefix: "Anlass-Anfrage TKSV",
    intro: "Neue Anlass-Anfrage über lottasvizzera.ch",
    event: "Anlass",
    date: "Datum",
    time: "Uhrzeit",
    location: "Ort",
    duration: "Dauer",
    audience: "Teilnehmende",
    contact: "Kontaktperson",
    phone: "Telefon",
    notes: "Beschreibung / Programm",
  },
};

export function formatMembershipText(data: MembershipPayload): FormattedMail {
  const labels = MEMBERSHIP_LABELS[data.locale];
  const typeLabel = labels.memberTypes[data.memberType];
  const subject = `${labels.subjectPrefix} — ${data.firstName} ${data.lastName}`;

  const lines = [
    labels.intro,
    "",
    `${labels.type}: ${typeLabel}`,
    `${labels.quota}: CHF ${data.quota}`,
    `${labels.name}: ${data.firstName} ${data.lastName}`,
    `${labels.address}: ${data.street}, ${data.postalCode} ${data.city}`,
    data.birthDate
      ? `${labels.birthDate}: ${data.birthDate}`
      : null,
    data.phone
      ? `${labels.phone}: ${data.phone}`
      : null,
    `Email: ${data.email}`,
    `${labels.language}: ${data.locale.toUpperCase()}`,
  ].filter((line): line is string => line !== null);

  return {
    subject,
    body: lines.join("\n"),
  };
}

export function formatEventText(data: EventPayload): FormattedMail {
  const labels = EVENT_LABELS[data.locale];
  const subject = `${labels.subjectPrefix} — ${data.eventName}`;

  const lines = [
    labels.intro,
    "",
    `${labels.event}: ${data.eventName}`,
    `${labels.date}: ${data.eventDate}`,
    `${labels.time}: ${data.eventTime}`,
    `${labels.location}: ${data.eventLocation}`,
    `${labels.duration}: ${data.eventDuration}`,
    data.eventAudience
      ? `${labels.audience}: ${data.eventAudience}`
      : null,
    "",
    `${labels.contact}: ${data.firstName} ${data.lastName}`,
    `${labels.phone}: ${data.phone}`,
    `Email: ${data.email}`,
    "",
    `${labels.notes}:`,
    data.eventNotes,
  ].filter((line): line is string => line !== null);

  return {
    subject,
    body: lines.join("\n"),
  };
}

const TRIAL_LABELS: Record<Locale, {
  subjectPrefix: string;
  intro: string;
  participant: string;
  ageGroup: string;
  ageGroups: Record<TrialPayload["ageGroup"], string>;
  preferredDate: string;
  phone: string;
  notes: string;
  language: string;
}> = {
  it: {
    subjectPrefix: "Richiesta prova allenamento ATLS",
    intro: "Nuova richiesta di prova gratuita da lottasvizzera.ch",
    participant: "Nome partecipante / referente",
    ageGroup: "Fascia d’età",
    ageGroups: { youth: "Giovani (8-15 anni)", adult: "Attivi (16+)" },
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
    data.preferredDate
      ? `${labels.preferredDate}: ${data.preferredDate}`
      : null,
    `Email: ${data.email}`,
    data.phone
      ? `${labels.phone}: ${data.phone}`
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
