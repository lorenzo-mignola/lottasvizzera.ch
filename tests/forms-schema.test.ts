import { describe, expect, it } from "vitest";
import {
  formatEventText,
  formatMembershipText,
  formatTrialText,
} from "@/features/forms/formatters";
import {
  eventPayloadSchema,
  formSubmissionSchema,
  membershipPayloadSchema,
  trialPayloadSchema,
} from "@/features/forms/schema";
import { getUpcomingTrialDateOptions } from "@/features/forms/trial-dates";

const validMembership = {
  kind: "membership" as const,
  locale: "it" as const,
  memberType: "passive" as const,
  quota: "20",
  firstName: "Mario",
  lastName: "Rossi",
  street: "Via Cantonale 1",
  postalCode: "6806",
  city: "Sigirino",
  birthDate: "1990-05-12",
  phone: "+41 79 000 00 00",
  email: "mario@example.ch",
  consent: true as const,
  website: "",
  startedAt: 1700000000000,
};

const validEvent = {
  kind: "event" as const,
  locale: "de" as const,
  eventName: "Dorffest",
  eventDate: "2026-08-01",
  eventTime: "14:00",
  eventLocation: "Lugano",
  eventDuration: "3 Stunden",
  eventAudience: "Familien",
  eventNotes: "Wir möchten eine Vorführung organisieren.",
  firstName: "Anna",
  lastName: "Meier",
  phone: "+41 79 111 22 33",
  email: "anna@example.ch",
  consent: true as const,
  website: "",
  startedAt: 1700000000000,
};

describe("forms schema & formatters", () => {
  it("accepts valid membership and event payloads via discriminated union", () => {
    const m = formSubmissionSchema.safeParse(validMembership);
    expect(m.success).toBe(true);
    if (m.success && m.data.kind === "membership") {
      expect(m.data.quota).toBe(20);
    }

    const e = formSubmissionSchema.safeParse(validEvent);
    expect(e.success).toBe(true);
  });

  it("enforces minimum quota of 20 CHF for passive and 50 CHF for supporter", () => {
    const lowPassive = membershipPayloadSchema.safeParse({
      ...validMembership,
      memberType: "passive",
      quota: "15",
    });
    expect(lowPassive.success).toBe(false);
    if (!lowPassive.success) {
      expect(lowPassive.error.issues[0]?.message).toBe("invalidQuotaPassive");
    }

    const lowSupporter = membershipPayloadSchema.safeParse({
      ...validMembership,
      memberType: "supporter",
      quota: "40",
    });
    expect(lowSupporter.success).toBe(false);
    if (!lowSupporter.success) {
      expect(lowSupporter.error.issues[0]?.message).toBe("invalidQuotaSupporter");
    }

    const okSupporter = membershipPayloadSchema.safeParse({
      ...validMembership,
      memberType: "supporter",
      quota: "50",
    });
    expect(okSupporter.success).toBe(true);
  });

  it("rejects missing consent and invalid email", () => {
    const noConsent = eventPayloadSchema.safeParse({
      ...validEvent,
      consent: false,
    });
    expect(noConsent.success).toBe(false);
    if (!noConsent.success) {
      expect(noConsent.error.issues[0]?.message).toBe("consentRequired");
    }

    const badEmail = membershipPayloadSchema.safeParse({
      ...validMembership,
      email: "not-an-email",
    });
    expect(badEmail.success).toBe(false);
    if (!badEmail.success) {
      expect(badEmail.error.issues[0]?.message).toBe("invalidEmail");
    }
  });

  it("formats membership and event notification texts in IT and DE", () => {
    const parsedM = membershipPayloadSchema.parse(validMembership);
    const itMail = formatMembershipText(parsedM);
    expect(itMail.subject).toContain("Richiesta iscrizione ATLS");
    expect(itMail.body).toContain("CHF 20");
    expect(itMail.body).toContain("Mario Rossi");

    const parsedDeM = membershipPayloadSchema.parse({
      ...validMembership,
      locale: "de",
      memberType: "supporter",
      quota: "50",
    });
    const deMail = formatMembershipText(parsedDeM);
    expect(deMail.subject).toContain("Beitrittsanfrage TKSV");
    expect(deMail.body).toContain("Gönnermitglied");

    const parsedE = eventPayloadSchema.parse(validEvent);
    const eventMail = formatEventText(parsedE);
    expect(eventMail.subject).toContain("Anlass-Anfrage TKSV");
    expect(eventMail.body).toContain("Dorffest");
    expect(eventMail.body).toContain("Anna Meier");

    const parsedTrialPhone = trialPayloadSchema.parse({
      kind: "trial",
      locale: "it",
      participantName: "Luca Rossi",
      ageGroup: "youth",
      contactMethod: "phone",
      preferredDate: "Gio 24 dic",
      email: "",
      phone: "+41 79 222 33 44",
      notes: "9 anni",
      consent: true,
      website: "",
      startedAt: 1700000000000,
    });
    expect(formSubmissionSchema.safeParse(parsedTrialPhone).success).toBe(true);
    const trialPhoneMail = formatTrialText(parsedTrialPhone);
    expect(trialPhoneMail.subject).toContain("Richiesta prova allenamento ATLS");
    expect(trialPhoneMail.body).toContain("Luca Rossi");
    expect(trialPhoneMail.body).toContain("Giovani (8-15 anni)");
    expect(trialPhoneMail.body).toContain("Contatto preferito: Telefono");
    expect(trialPhoneMail.body).toContain("+41 79 222 33 44");
    expect(trialPhoneMail.body).not.toContain("Email:");

    const parsedTrialEmail = trialPayloadSchema.parse({
      kind: "trial",
      locale: "de",
      participantName: "Anna Meier",
      ageGroup: "adult",
      contactMethod: "email",
      preferredDate: "Nach Vereinbarung",
      email: "anna@example.ch",
      phone: "",
      notes: "",
      consent: true,
      website: "",
      startedAt: 1700000000000,
    });
    expect(formSubmissionSchema.safeParse(parsedTrialEmail).success).toBe(true);
    const trialEmailMail = formatTrialText(parsedTrialEmail);
    expect(trialEmailMail.subject).toContain("Schnuppertraining-Anfrage TKSV");
    expect(trialEmailMail.body).toContain("Bevorzugter Kontakt: E-Mail");
    expect(trialEmailMail.body).toContain("Email: anna@example.ch");
    expect(trialEmailMail.body).not.toContain("Telefon:");
  });

  it("validates trial contact fields according to selected contactMethod", () => {
    const baseTrial = {
      kind: "trial" as const,
      locale: "it" as const,
      participantName: "Marco Bianchi",
      ageGroup: "youth" as const,
      preferredDate: "Da concordare",
      notes: "",
      consent: true as const,
      website: "",
      startedAt: 1700000000000,
    };

    const missingPhone = trialPayloadSchema.safeParse({
      ...baseTrial,
      contactMethod: "phone",
      phone: "",
      email: "marco@example.ch",
    });
    expect(missingPhone.success).toBe(false);
    if (!missingPhone.success) {
      expect(missingPhone.error.issues[0]?.path).toEqual(["phone"]);
      expect(missingPhone.error.issues[0]?.message).toBe("required");
    }

    const shortPhone = trialPayloadSchema.safeParse({
      ...baseTrial,
      contactMethod: "phone",
      phone: "123",
      email: "",
    });
    expect(shortPhone.success).toBe(false);
    if (!shortPhone.success) {
      expect(shortPhone.error.issues[0]?.path).toEqual(["phone"]);
      expect(shortPhone.error.issues[0]?.message).toBe("invalidPhone");
    }

    const badEmail = trialPayloadSchema.safeParse({
      ...baseTrial,
      contactMethod: "email",
      phone: "+41 79 123 45 67",
      email: "not-valid",
    });
    expect(badEmail.success).toBe(false);
    if (!badEmail.success) {
      expect(badEmail.error.issues[0]?.path).toEqual(["email"]);
      expect(badEmail.error.issues[0]?.message).toBe("invalidEmail");
    }
  });

  it("computes the next two upcoming Thursdays and shifts past Thursday 16:00", () => {
    // Tuesday 2026-12-22 10:00 -> Thu Dec 24 & Thu Dec 31
    const tuesdayOptions = getUpcomingTrialDateOptions("it", new Date(2026, 11, 22, 10, 0));
    expect(tuesdayOptions).toHaveLength(3);
    expect(tuesdayOptions[0]?.label).toContain("24");
    expect(tuesdayOptions[1]?.label).toContain("31");
    expect(tuesdayOptions[2]?.label).toBe("Da concordare");

    // Thursday 2026-12-24 17:00 -> shifts to next week Thu Dec 31 & Thu Jan 7
    const lateThursdayOptions = getUpcomingTrialDateOptions("de", new Date(2026, 11, 24, 17, 0));
    expect(lateThursdayOptions[0]?.label).toContain("31");
    expect(lateThursdayOptions[1]?.label).toContain("7");
    expect(lateThursdayOptions[2]?.label).toBe("Nach Vereinbarung");
  });
});
