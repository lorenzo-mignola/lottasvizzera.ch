import { z } from "zod";
import { trialPayloadSchema } from "./trial-schema";

export {
  TRIAL_DEFAULT_VALUES,
  trialFormSchema,
  type TrialFormValues,
  type TrialPayload,
  trialPayloadSchema,
} from "./trial-schema";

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

const membershipSharedFields = {
  memberType: z.enum(["passive", "supporter"]),
  firstName: requiredLine(120),
  lastName: requiredLine(120),
  street: requiredLine(180),
  postalCode: requiredLine(20),
  city: requiredLine(120),
  email: emailSchema,
  consent: consentSchema,
};

function parseQuotaValue(value: unknown): number {
  return typeof value === "string" && value.trim() === ""
    ? Number.NaN
    : Number(value);
}

function validateMembershipQuota(
  data: { memberType: "passive" | "supporter"; quota: number },
  ctx: z.RefinementCtx,
) {
  const minQuota = data.memberType === "supporter"
    ? 50
    : 20;
  const message = data.memberType === "supporter"
    ? "invalidQuotaSupporter"
    : "invalidQuotaPassive";

  if (!Number.isFinite(data.quota) || !Number.isInteger(data.quota) || data.quota > 100000) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["quota"],
      message,
    });
    return;
  }

  if (data.quota < minQuota) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["quota"],
      message,
    });
  }
}

export const membershipFormSchema = z
  .object({
    ...membershipSharedFields,
    quota: z
      .string()
      .transform(parseQuotaValue)
      .pipe(z.number({ error: "required" })),
    birthDate: safeSingleLine(40),
    phone: safeSingleLine(60),
  })
  .superRefine(validateMembershipQuota);

export const membershipPayloadSchema = z
  .object({
    kind: z.literal("membership"),
    locale: localeSchema,
    ...membershipSharedFields,
    quota: z.preprocess(parseQuotaValue, z.number({ error: "required" })),
    birthDate: safeSingleLine(40).optional().default(""),
    phone: safeSingleLine(60).optional().default(""),
    website: z.string().max(200).optional().default(""),
    startedAt: z.coerce.number().int().positive(),
  })
  .superRefine(validateMembershipQuota);

const eventSharedFields = {
  eventName: requiredLine(180),
  eventDate: requiredLine(60),
  eventTime: requiredLine(60),
  eventLocation: requiredLine(180),
  eventDuration: requiredLine(100),
  eventNotes: z
    .string()
    .trim()
    .min(1, "required")
    .max(4000, "tooLong"),
  firstName: requiredLine(120),
  lastName: requiredLine(120),
  phone: requiredLine(60),
  email: emailSchema,
  consent: consentSchema,
};

export const eventFormSchema = z.object({
  ...eventSharedFields,
  eventAudience: safeSingleLine(120),
});

export const eventPayloadSchema = z.object({
  kind: z.literal("event"),
  locale: localeSchema,
  ...eventSharedFields,
  eventAudience: safeSingleLine(120).optional().default(""),
  website: z.string().max(200).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
});

export const formSubmissionSchema = z.discriminatedUnion("kind", [
  membershipPayloadSchema,
  eventPayloadSchema,
  trialPayloadSchema,
]);

export interface MembershipFormValues {
  memberType: "passive" | "supporter";
  quota: string;
  firstName: string;
  lastName: string;
  street: string;
  postalCode: string;
  city: string;
  birthDate: string;
  phone: string;
  email: string;
  consent: boolean;
}

export const MEMBERSHIP_DEFAULT_VALUES: MembershipFormValues = {
  memberType: "passive",
  quota: "20",
  firstName: "",
  lastName: "",
  street: "",
  postalCode: "",
  city: "",
  birthDate: "",
  phone: "",
  email: "",
  consent: false,
};

export interface EventFormValues {
  eventName: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventDuration: string;
  eventAudience: string;
  eventNotes: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  consent: boolean;
}

export const EVENT_DEFAULT_VALUES: EventFormValues = {
  eventName: "",
  eventDate: "",
  eventTime: "",
  eventLocation: "",
  eventDuration: "",
  eventAudience: "",
  eventNotes: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  consent: false,
};

export type MembershipPayload = z.infer<typeof membershipPayloadSchema>;
export type EventPayload = z.infer<typeof eventPayloadSchema>;
export type FormSubmissionPayload = z.infer<typeof formSubmissionSchema>;
