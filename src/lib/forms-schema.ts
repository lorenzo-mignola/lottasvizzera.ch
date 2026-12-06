import { z } from "zod";

const localeSchema = z.enum(["it", "de"]);

function safeSingleLine(max: number) {
  return z
    .string()
    .trim()
    .max(max)
    .transform(value => value.replace(/[\r\n]+/g, " "));
}

function requiredLine(max = 160) {
  return safeSingleLine(max).refine(value => value.length > 0, {
    message: "required",
  });
}

const emailSchema = z
  .string()
  .trim()
  .max(200)
  .email("invalidEmail")
  .transform(value => value.replace(/[\r\n]+/g, ""));

export const membershipPayloadSchema = z
  .object({
    kind: z.literal("membership"),
    locale: localeSchema,
    memberType: z.enum(["passive", "supporter"]),
    quota: z.preprocess(
      value => (typeof value === "string" && value.trim() === ""
        ? Number.NaN
        : Number(value)),
      z.number({ error: "required" }),
    ),
    firstName: requiredLine(120),
    lastName: requiredLine(120),
    street: requiredLine(180),
    postalCode: requiredLine(20),
    city: requiredLine(120),
    birthDate: safeSingleLine(40).optional().default(""),
    phone: safeSingleLine(60).optional().default(""),
    email: emailSchema,
    consent: z.literal(true, {
      error: "consentRequired",
    }),
    website: z.string().max(200).optional().default(""),
    startedAt: z.coerce.number().int().positive(),
  })
  .superRefine((data, ctx) => {
    const minQuota = data.memberType === "supporter"
      ? 50
      : 20;
    if (!Number.isFinite(data.quota) || !Number.isInteger(data.quota) || data.quota > 100000) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quota"],
        message: data.memberType === "supporter"
          ? "invalidQuotaSupporter"
          : "invalidQuotaPassive",
      });
      return;
    }
    if (data.quota < minQuota) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quota"],
        message:
          data.memberType === "supporter"
            ? "invalidQuotaSupporter"
            : "invalidQuotaPassive",
      });
    }
  });

export const eventPayloadSchema = z.object({
  kind: z.literal("event"),
  locale: localeSchema,
  eventName: requiredLine(180),
  eventDate: requiredLine(60),
  eventTime: requiredLine(60),
  eventLocation: requiredLine(180),
  eventDuration: requiredLine(100),
  eventAudience: safeSingleLine(120).optional().default(""),
  eventNotes: z
    .string()
    .trim()
    .min(1, "required")
    .max(4000, "tooLong"),
  firstName: requiredLine(120),
  lastName: requiredLine(120),
  phone: requiredLine(60),
  email: emailSchema,
  consent: z.literal(true, {
    error: "consentRequired",
  }),
  website: z.string().max(200).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
});

export const formSubmissionSchema = z.discriminatedUnion("kind", [
  membershipPayloadSchema,
  eventPayloadSchema,
]);

export type MembershipPayload = z.infer<typeof membershipPayloadSchema>;
export type EventPayload = z.infer<typeof eventPayloadSchema>;
export type FormSubmissionPayload = z.infer<typeof formSubmissionSchema>;

export function formatMembershipText(data: MembershipPayload): {
  subject: string;
  body: string;
} {
  const isDe = data.locale === "de";
  const typeLabel
    = data.memberType === "supporter"
      ? (isDe ? "Gönnermitglied" : "Membro sostenitore")
      : (isDe ? "Passivmitglied" : "Membro passivo");

  const subject = isDe
    ? `Beitrittsanfrage TKSV — ${data.firstName} ${data.lastName}`
    : `Richiesta iscrizione ATLS — ${data.firstName} ${data.lastName}`;

  const lines = [
    isDe ? "Neue Beitrittsanfrage über lottasvizzera.ch" : "Nuova richiesta di iscrizione da lottasvizzera.ch",
    "",
    `${isDe ? "Mitgliedschaft" : "Tipo di adesione"}: ${typeLabel}`,
    `${isDe ? "Jahresbeitrag" : "Quota annua"}: CHF ${data.quota}`,
    `${isDe ? "Name" : "Nome e cognome"}: ${data.firstName} ${data.lastName}`,
    `${isDe ? "Adresse" : "Indirizzo"}: ${data.street}, ${data.postalCode} ${data.city}`,
    data.birthDate
      ? `${isDe ? "Geburtsdatum" : "Data di nascita"}: ${data.birthDate}`
      : null,
    data.phone
      ? `${isDe ? "Telefon" : "Telefono"}: ${data.phone}`
      : null,
    `Email: ${data.email}`,
    `${isDe ? "Sprache" : "Lingua"}: ${data.locale.toUpperCase()}`,
  ].filter((line): line is string => line !== null);

  return {
    subject,
    body: lines.join("\n"),
  };
}

export function formatEventText(data: EventPayload): {
  subject: string;
  body: string;
} {
  const isDe = data.locale === "de";
  const subject = isDe
    ? `Anlass-Anfrage TKSV — ${data.eventName}`
    : `Richiesta evento ATLS — ${data.eventName}`;

  const lines = [
    isDe ? "Neue Anlass-Anfrage über lottasvizzera.ch" : "Nuova richiesta evento da lottasvizzera.ch",
    "",
    `${isDe ? "Anlass" : "Manifestazione"}: ${data.eventName}`,
    `${isDe ? "Datum" : "Data"}: ${data.eventDate}`,
    `${isDe ? "Uhrzeit" : "Orario"}: ${data.eventTime}`,
    `${isDe ? "Ort" : "Luogo"}: ${data.eventLocation}`,
    `${isDe ? "Dauer" : "Durata prevista"}: ${data.eventDuration}`,
    data.eventAudience
      ? `${isDe ? "Teilnehmende" : "Pubblico previsto"}: ${data.eventAudience}`
      : null,
    "",
    `${isDe ? "Kontaktperson" : "Referente"}: ${data.firstName} ${data.lastName}`,
    `${isDe ? "Telefon" : "Telefono"}: ${data.phone}`,
    `Email: ${data.email}`,
    "",
    `${isDe ? "Beschreibung / Programm" : "Descrizione / programma"}:`,
    data.eventNotes,
  ].filter((line): line is string => line !== null);

  return {
    subject,
    body: lines.join("\n"),
  };
}
