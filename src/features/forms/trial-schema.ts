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

const consentSchema = z
  .boolean({ error: "consentRequired" })
  .refine((value): value is true => value === true, {
    message: "consentRequired",
  });

const trialSharedFields = {
  participantName: requiredLine(120),
  ageGroup: z.enum(["youth", "adult"]),
  email: emailSchema,
  consent: consentSchema,
};

export const trialFormSchema = z.object({
  ...trialSharedFields,
  preferredDate: safeSingleLine(60),
  phone: safeSingleLine(60),
  notes: z.string().trim().max(2000, "tooLong"),
});

export const trialPayloadSchema = z.object({
  kind: z.literal("trial"),
  locale: localeSchema,
  ...trialSharedFields,
  preferredDate: safeSingleLine(60).optional().default(""),
  phone: safeSingleLine(60).optional().default(""),
  notes: z.string().trim().max(2000, "tooLong").optional().default(""),
  website: z.string().max(200).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
});

export interface TrialFormValues {
  participantName: string;
  ageGroup: "youth" | "adult";
  preferredDate: string;
  email: string;
  phone: string;
  notes: string;
  consent: boolean;
}

export const TRIAL_DEFAULT_VALUES: TrialFormValues = {
  participantName: "",
  ageGroup: "youth",
  preferredDate: "",
  email: "",
  phone: "",
  notes: "",
  consent: false,
};

export type TrialPayload = z.infer<typeof trialPayloadSchema>;
