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

    const parsedTrial = trialPayloadSchema.parse({
      kind: "trial",
      locale: "it",
      participantName: "Luca Rossi",
      ageGroup: "youth",
      preferredDate: "Giovedì prossimo",
      email: "luca@example.ch",
      phone: "+41 79 222 33 44",
      notes: "9 anni",
      consent: true,
      website: "",
      startedAt: 1700000000000,
    });
    expect(formSubmissionSchema.safeParse(parsedTrial).success).toBe(true);
    const trialMail = formatTrialText(parsedTrial);
    expect(trialMail.subject).toContain("Richiesta prova allenamento ATLS");
    expect(trialMail.body).toContain("Luca Rossi");
    expect(trialMail.body).toContain("Giovani (8-15 anni)");
  });
});
