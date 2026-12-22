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

const optionalEmailSchema = safeSingleLine(200);

const emailCheckSchema = z.string().email();

const consentSchema = z
  .boolean({ error: "consentRequired" })
  .refine((value): value is true => value === true, {
    message: "consentRequired",
  });

export type TrialContactMethod = "phone" | "email";

function validateTrialContact(
  data: { contactMethod: TrialContactMethod; phone: string; email: string },
  ctx: z.RefinementCtx,
) {
  if (data.contactMethod === "phone") {
    const digits = data.phone.replace(/\D/g, "");
    if (data.phone.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: "required",
      });
    }
    else if (digits.length < 7) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: "invalidPhone",
      });
    }
  }
  else {
    if (data.email.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "required",
      });
    }
    else if (!emailCheckSchema.safeParse(data.email).success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "invalidEmail",
      });
    }
  }
}

const trialSharedFields = {
  participantName: requiredLine(120),
  ageGroup: z.enum(["youth", "adult"]),
  contactMethod: z.enum(["phone", "email"]),
  consent: consentSchema,
};

export const trialFormSchema = z
  .object({
    ...trialSharedFields,
    preferredDate: safeSingleLine(80),
    email: optionalEmailSchema,
    phone: safeSingleLine(60),
    notes: z.string().trim().max(2000, "tooLong"),
  })
  .superRefine(validateTrialContact);

export const trialPayloadSchema = z
  .object({
    kind: z.literal("trial"),
    locale: localeSchema,
    ...trialSharedFields,
    preferredDate: safeSingleLine(80).optional().default(""),
    email: optionalEmailSchema.optional().default(""),
    phone: safeSingleLine(60).optional().default(""),
    notes: z.string().trim().max(2000, "tooLong").optional().default(""),
    website: z.string().max(200).optional().default(""),
    startedAt: z.coerce.number().int().positive(),
  })
  .superRefine(validateTrialContact);

export interface TrialFormValues {
  participantName: string;
  ageGroup: "youth" | "adult";
  contactMethod: TrialContactMethod;
  preferredDate: string;
  email: string;
  phone: string;
  notes: string;
  consent: boolean;
}

export const TRIAL_DEFAULT_VALUES: TrialFormValues = {
  participantName: "",
  ageGroup: "youth",
  contactMethod: "phone",
  preferredDate: "",
  email: "",
  phone: "",
  notes: "",
  consent: false,
};

export type TrialPayload = z.infer<typeof trialPayloadSchema>;
