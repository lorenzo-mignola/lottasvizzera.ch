"use client";

import type { FormEvent } from "react";
import type { SiteDictionary } from "@/content/ui/types";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { useRef, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { eventPayloadSchema, formatEventText } from "@/lib/forms-schema";
import { routePath } from "@/lib/routes";
import { FormFallbackAlert } from "./form-fallback-alert";

interface EventRequestFormProps {
  locale: Locale;
  copy: SiteDictionary["forms"];
}

type FieldErrors = Record<string, string>;

export function EventRequestForm({ locale, copy }: EventRequestFormProps) {
  const [startedAt] = useState<number>(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventDuration, setEventDuration] = useState("");
  const [eventAudience, setEventAudience] = useState("");
  const [eventNotes, setEventNotes] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [fallbackMail, setFallbackMail] = useState<{ subject: string; body: string } | null>(null);

  function translateError(code: string): string {
    if (code in copy.errors) {
      return copy.errors[code as keyof typeof copy.errors];
    }
    return copy.errors.required;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setFallbackMail(null);

    const payload = {
      kind: "event" as const,
      locale,
      eventName,
      eventDate,
      eventTime,
      eventLocation,
      eventDuration,
      eventAudience,
      eventNotes,
      firstName,
      lastName,
      phone,
      email,
      consent: consent ? true : undefined,
      website,
      startedAt,
    };

    const parsed = eventPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) {
          nextErrors[key] = translateError(issue.message);
        }
      }
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      if (firstKey && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `[name="${firstKey}"], #event-${firstKey}`,
        );
        el?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("submitting");

    const formatted = formatEventText(parsed.data);

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        setStatus("error");
        setFallbackMail(formatted);
        return;
      }

      setStatus("success");
    }
    catch {
      setStatus("error");
      setFallbackMail(formatted);
    }
  }

  if (status === "success") {
    return (
      <Alert role="status" className="border-primary/40 bg-card p-6">
        <AlertTitle className="font-serif text-2xl font-normal text-foreground">
          {copy.successTitle}
        </AlertTitle>
        <AlertDescription className="mt-2 text-base text-foreground/90">
          {copy.eventSuccess}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-8 border border-border bg-card p-6 sm:p-8"
    >
      <p className="text-sm text-muted-foreground">{copy.requiredNote}</p>

      {/* Honeypot invisibile anti-spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="event-website">Website</label>
        <input
          id="event-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={e => setWebsite(e.target.value)}
        />
      </div>

      <FieldGroup>
        <Field data-invalid={Boolean(errors.eventName) || undefined}>
          <FieldLabel htmlFor="event-eventName">
            {copy.fields.eventName}
            {" "}
            *
          </FieldLabel>
          <Input
            id="event-eventName"
            name="eventName"
            placeholder={copy.fields.eventNamePlaceholder}
            value={eventName}
            onChange={e => setEventName(e.target.value)}
            aria-invalid={Boolean(errors.eventName) || undefined}
            aria-describedby={errors.eventName ? "event-eventName-err" : undefined}
          />
          {errors.eventName && (
            <FieldError id="event-eventName-err">{errors.eventName}</FieldError>
          )}
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.eventDate) || undefined}>
            <FieldLabel htmlFor="event-eventDate">
              {copy.fields.eventDate}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-eventDate"
              name="eventDate"
              type="date"
              value={eventDate}
              onChange={e => setEventDate(e.target.value)}
              aria-invalid={Boolean(errors.eventDate) || undefined}
              aria-describedby={errors.eventDate ? "event-eventDate-err" : undefined}
            />
            {errors.eventDate && (
              <FieldError id="event-eventDate-err">{errors.eventDate}</FieldError>
            )}
          </Field>

          <Field data-invalid={Boolean(errors.eventTime) || undefined}>
            <FieldLabel htmlFor="event-eventTime">
              {copy.fields.eventTime}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-eventTime"
              name="eventTime"
              placeholder={copy.fields.eventTimePlaceholder}
              value={eventTime}
              onChange={e => setEventTime(e.target.value)}
              aria-invalid={Boolean(errors.eventTime) || undefined}
              aria-describedby={errors.eventTime ? "event-eventTime-err" : undefined}
            />
            {errors.eventTime && (
              <FieldError id="event-eventTime-err">{errors.eventTime}</FieldError>
            )}
          </Field>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.eventLocation) || undefined}>
            <FieldLabel htmlFor="event-eventLocation">
              {copy.fields.eventLocation}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-eventLocation"
              name="eventLocation"
              value={eventLocation}
              onChange={e => setEventLocation(e.target.value)}
              aria-invalid={Boolean(errors.eventLocation) || undefined}
              aria-describedby={errors.eventLocation ? "event-eventLocation-err" : undefined}
            />
            {errors.eventLocation && (
              <FieldError id="event-eventLocation-err">{errors.eventLocation}</FieldError>
            )}
          </Field>

          <Field data-invalid={Boolean(errors.eventDuration) || undefined}>
            <FieldLabel htmlFor="event-eventDuration">
              {copy.fields.eventDuration}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-eventDuration"
              name="eventDuration"
              placeholder={copy.fields.eventDurationPlaceholder}
              value={eventDuration}
              onChange={e => setEventDuration(e.target.value)}
              aria-invalid={Boolean(errors.eventDuration) || undefined}
              aria-describedby={errors.eventDuration ? "event-eventDuration-err" : undefined}
            />
            {errors.eventDuration && (
              <FieldError id="event-eventDuration-err">{errors.eventDuration}</FieldError>
            )}
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="event-eventAudience">
            {copy.fields.eventAudience}
          </FieldLabel>
          <Input
            id="event-eventAudience"
            name="eventAudience"
            placeholder={copy.fields.eventAudiencePlaceholder}
            value={eventAudience}
            onChange={e => setEventAudience(e.target.value)}
          />
        </Field>

        <Field data-invalid={Boolean(errors.eventNotes) || undefined}>
          <FieldLabel htmlFor="event-eventNotes">
            {copy.fields.eventNotes}
            {" "}
            *
          </FieldLabel>
          <Textarea
            id="event-eventNotes"
            name="eventNotes"
            rows={4}
            placeholder={copy.fields.eventNotesPlaceholder}
            value={eventNotes}
            onChange={e => setEventNotes(e.target.value)}
            aria-invalid={Boolean(errors.eventNotes) || undefined}
            aria-describedby={errors.eventNotes ? "event-eventNotes-err" : undefined}
          />
          {errors.eventNotes && (
            <FieldError id="event-eventNotes-err">{errors.eventNotes}</FieldError>
          )}
        </Field>

        <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.firstName) || undefined}>
            <FieldLabel htmlFor="event-firstName">
              {copy.fields.firstName}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-firstName"
              name="firstName"
              autoComplete="given-name"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              aria-invalid={Boolean(errors.firstName) || undefined}
              aria-describedby={errors.firstName ? "event-firstName-err" : undefined}
            />
            {errors.firstName && (
              <FieldError id="event-firstName-err">{errors.firstName}</FieldError>
            )}
          </Field>

          <Field data-invalid={Boolean(errors.lastName) || undefined}>
            <FieldLabel htmlFor="event-lastName">
              {copy.fields.lastName}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-lastName"
              name="lastName"
              autoComplete="family-name"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              aria-invalid={Boolean(errors.lastName) || undefined}
              aria-describedby={errors.lastName ? "event-lastName-err" : undefined}
            />
            {errors.lastName && (
              <FieldError id="event-lastName-err">{errors.lastName}</FieldError>
            )}
          </Field>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.phone) || undefined}>
            <FieldLabel htmlFor="event-phone">
              {copy.fields.phone}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone) || undefined}
              aria-describedby={errors.phone ? "event-phone-err" : undefined}
            />
            {errors.phone && (
              <FieldError id="event-phone-err">{errors.phone}</FieldError>
            )}
          </Field>

          <Field data-invalid={Boolean(errors.email) || undefined}>
            <FieldLabel htmlFor="event-email">
              {copy.fields.email}
              {" "}
              *
            </FieldLabel>
            <Input
              id="event-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email) || undefined}
              aria-describedby={errors.email ? "event-email-err" : undefined}
            />
            {errors.email && (
              <FieldError id="event-email-err">{errors.email}</FieldError>
            )}
          </Field>
        </div>

        <Field data-invalid={Boolean(errors.consent) || undefined}>
          <div className="flex items-start gap-3">
            <Checkbox
              id="event-consent"
              checked={consent}
              onCheckedChange={checked => setConsent(Boolean(checked))}
              aria-invalid={Boolean(errors.consent) || undefined}
              aria-describedby={errors.consent ? "event-consent-err" : undefined}
              className="mt-1"
            />
            <FieldLabel
              htmlFor="event-consent"
              className="block cursor-pointer text-sm leading-relaxed font-normal text-foreground"
            >
              {copy.consentPrefix}
              {" "}
              <Link
                href={routePath(locale, "privacy")}
                className="text-primary underline underline-offset-4 hover:text-primary/80"
              >
                {copy.privacyLinkLabel}
              </Link>
              {copy.consentSuffix}
            </FieldLabel>
          </div>
          {errors.consent && (
            <FieldError id="event-consent-err">{errors.consent}</FieldError>
          )}
        </Field>
      </FieldGroup>

      {status === "error" && fallbackMail && (
        <FormFallbackAlert
          title={copy.errorTitle}
          intro={copy.errorFallbackIntro}
          subject={fallbackMail.subject}
          body={fallbackMail.body}
          openMailtoLabel={copy.openMailtoLabel}
          copyTextLabel={copy.copyTextLabel}
          copiedLabel={copy.copiedLabel}
        />
      )}

      <div>
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" && <Spinner data-icon="inline-start" />}
          <span>
            {status === "submitting"
              ? copy.submitting
              : copy.submitEvent}
          </span>
        </Button>
      </div>
    </form>
  );
}
