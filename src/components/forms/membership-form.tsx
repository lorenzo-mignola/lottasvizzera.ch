"use client";

import type { FormEvent } from "react";
import type { FormsContent } from "@/content/shared/forms";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { useRef, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Spinner } from "@/components/ui/spinner";
import { formatMembershipText, membershipPayloadSchema } from "@/lib/forms-schema";
import { routePath } from "@/lib/routes";
import { FormFallbackAlert } from "./form-fallback-alert";

interface MembershipFormProps {
  locale: Locale;
  copy: FormsContent;
  clubEmail: string;
}

type FieldErrors = Record<string, string>;

export function MembershipForm({ locale, copy, clubEmail }: MembershipFormProps) {
  const [startedAt] = useState<number>(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  const [memberType, setMemberType] = useState<"passive" | "supporter">("passive");
  const [quota, setQuota] = useState("20");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [street, setStreet] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [birthDate, setBirthDate] = useState("");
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

  function handleTypeChange(value: unknown) {
    const next = value === "supporter"
      ? "supporter"
      : "passive";
    setMemberType(next);
    const num = Number(quota);
    if (next === "supporter" && (!Number.isFinite(num) || num < 50)) {
      setQuota("50");
    }
    if (next === "passive" && (!Number.isFinite(num) || num === 50)) {
      setQuota("20");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setFallbackMail(null);

    const payload = {
      kind: "membership" as const,
      locale,
      memberType,
      quota,
      firstName,
      lastName,
      street,
      postalCode,
      city,
      birthDate,
      phone,
      email,
      consent: consent ? true : undefined,
      website,
      startedAt,
    };

    const parsed = membershipPayloadSchema.safeParse(payload);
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
          `[name="${firstKey}"], #membership-${firstKey}`,
        );
        el?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("submitting");

    const formatted = formatMembershipText(parsed.data);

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
          {copy.membershipSuccess}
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
      <p className="type-small text-foreground/85">{copy.requiredNote}</p>

      {/* Honeypot invisibile anti-spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="membership-website">Website</label>
        <input
          id="membership-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={e => setWebsite(e.target.value)}
        />
      </div>

      <FieldGroup>
        <FieldSet>
          <FieldLegend>{copy.fields.memberTypeLegend}</FieldLegend>
          <RadioGroup
            value={memberType}
            onValueChange={handleTypeChange}
            className="grid gap-3 sm:grid-cols-2"
          >
            <FieldLabel
              htmlFor="membership-passive"
              className="w-full cursor-pointer items-center border border-border bg-background p-4"
            >
              <RadioGroupItem id="membership-passive" value="passive" />
              <span className="text-base font-normal text-foreground">
                {copy.fields.memberTypePassive}
              </span>
            </FieldLabel>
            <FieldLabel
              htmlFor="membership-supporter"
              className="w-full cursor-pointer items-center border border-border bg-background p-4"
            >
              <RadioGroupItem id="membership-supporter" value="supporter" />
              <span className="text-base font-normal text-foreground">
                {copy.fields.memberTypeSupporter}
              </span>
            </FieldLabel>
          </RadioGroup>
        </FieldSet>

        <Field data-invalid={Boolean(errors.quota) || undefined}>
          <FieldLabel htmlFor="membership-quota">
            {copy.fields.quota}
          </FieldLabel>
          <Input
            id="membership-quota"
            name="quota"
            type="number"
            inputMode="numeric"
            min={memberType === "supporter"
              ? 50
              : 20}
            max={100000}
            value={quota}
            onChange={e => setQuota(e.target.value)}
            aria-invalid={Boolean(errors.quota) || undefined}
            aria-describedby={errors.quota ? "membership-quota-err" : "membership-quota-hint"}
            className="max-w-xs tabular-nums"
          />
          <FieldDescription id="membership-quota-hint">
            {copy.fields.quotaHint}
          </FieldDescription>
          {errors.quota && (
            <FieldError id="membership-quota-err">{errors.quota}</FieldError>
          )}
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={Boolean(errors.firstName) || undefined}>
            <FieldLabel htmlFor="membership-firstName">
              {copy.fields.firstName}
            </FieldLabel>
            <Input
              id="membership-firstName"
              name="firstName"
              autoComplete="given-name"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              aria-invalid={Boolean(errors.firstName) || undefined}
              aria-describedby={errors.firstName ? "membership-firstName-err" : undefined}
            />
            {errors.firstName && (
              <FieldError id="membership-firstName-err">{errors.firstName}</FieldError>
            )}
          </Field>

          <Field data-invalid={Boolean(errors.lastName) || undefined}>
            <FieldLabel htmlFor="membership-lastName">
              {copy.fields.lastName}
            </FieldLabel>
            <Input
              id="membership-lastName"
              name="lastName"
              autoComplete="family-name"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              aria-invalid={Boolean(errors.lastName) || undefined}
              aria-describedby={errors.lastName ? "membership-lastName-err" : undefined}
            />
            {errors.lastName && (
              <FieldError id="membership-lastName-err">{errors.lastName}</FieldError>
            )}
          </Field>
        </div>

        <Field data-invalid={Boolean(errors.street) || undefined}>
          <FieldLabel htmlFor="membership-street">
            {copy.fields.street}
          </FieldLabel>
          <Input
            id="membership-street"
            name="street"
            autoComplete="street-address"
            value={street}
            onChange={e => setStreet(e.target.value)}
            aria-invalid={Boolean(errors.street) || undefined}
            aria-describedby={errors.street ? "membership-street-err" : undefined}
          />
          {errors.street && (
            <FieldError id="membership-street-err">{errors.street}</FieldError>
          )}
        </Field>

        <div className="grid gap-6 sm:grid-cols-3">
          <Field data-invalid={Boolean(errors.postalCode) || undefined}>
            <FieldLabel htmlFor="membership-postalCode">
              {copy.fields.postalCode}
            </FieldLabel>
            <Input
              id="membership-postalCode"
              name="postalCode"
              autoComplete="postal-code"
              inputMode="numeric"
              value={postalCode}
              onChange={e => setPostalCode(e.target.value)}
              aria-invalid={Boolean(errors.postalCode) || undefined}
              aria-describedby={errors.postalCode ? "membership-postalCode-err" : undefined}
            />
            {errors.postalCode && (
              <FieldError id="membership-postalCode-err">{errors.postalCode}</FieldError>
            )}
          </Field>

          <Field
            className="sm:col-span-2"
            data-invalid={Boolean(errors.city) || undefined}
          >
            <FieldLabel htmlFor="membership-city">
              {copy.fields.city}
            </FieldLabel>
            <Input
              id="membership-city"
              name="city"
              autoComplete="address-level2"
              value={city}
              onChange={e => setCity(e.target.value)}
              aria-invalid={Boolean(errors.city) || undefined}
              aria-describedby={errors.city ? "membership-city-err" : undefined}
            />
            {errors.city && (
              <FieldError id="membership-city-err">{errors.city}</FieldError>
            )}
          </Field>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="membership-birthDate">
              {copy.fields.birthDate}
            </FieldLabel>
            <Input
              id="membership-birthDate"
              name="birthDate"
              type="date"
              value={birthDate}
              onChange={e => setBirthDate(e.target.value)}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="membership-phone">
              {copy.fields.phone}
            </FieldLabel>
            <Input
              id="membership-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
          </Field>
        </div>

        <Field data-invalid={Boolean(errors.email) || undefined}>
          <FieldLabel htmlFor="membership-email">
            {copy.fields.email}
          </FieldLabel>
          <Input
            id="membership-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email) || undefined}
            aria-describedby={errors.email ? "membership-email-err" : undefined}
          />
          {errors.email && (
            <FieldError id="membership-email-err">{errors.email}</FieldError>
          )}
        </Field>

        <Field data-invalid={Boolean(errors.consent) || undefined}>
          <div className="flex items-start gap-3">
            <Checkbox
              id="membership-consent"
              checked={consent}
              onCheckedChange={checked => setConsent(Boolean(checked))}
              aria-invalid={Boolean(errors.consent) || undefined}
              aria-describedby={errors.consent ? "membership-consent-err" : undefined}
              className="mt-1"
            />
            <FieldLabel
              htmlFor="membership-consent"
              className="block cursor-pointer text-base leading-relaxed font-normal text-foreground"
            >
              {copy.consentPrefix}
              <Link
                href={routePath(locale, "privacy")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                {copy.privacyLinkLabel}
              </Link>
              {copy.consentSuffix}
            </FieldLabel>
          </div>
          {errors.consent && (
            <FieldError id="membership-consent-err">{errors.consent}</FieldError>
          )}
        </Field>
      </FieldGroup>

      {Object.keys(errors).length > 0 && (
        <Alert role="alert" variant="destructive">
          <AlertDescription>{copy.validationSummary}</AlertDescription>
        </Alert>
      )}

      {status === "error" && fallbackMail && (
        <FormFallbackAlert
          clubEmail={clubEmail}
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
              : copy.submitMembership}
          </span>
        </Button>
      </div>
    </form>
  );
}
