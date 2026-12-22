"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import type { Locale } from "@/types/locale";
import { useMemo, useSyncExternalStore } from "react";
import { useAppForm } from "./form-context";
import { FormShell } from "./form-shell";
import { formatTrialText } from "./formatters";
import { getStaticTrialDateOptions, getUpcomingTrialDateOptions } from "./trial-dates";
import { TrialFieldsSection } from "./trial-fields-section";
import {
  TRIAL_DEFAULT_VALUES,
  trialFormSchema,
  trialPayloadSchema,
} from "./trial-schema";
import { useFormTransport } from "./use-form-transport";

interface TrialRequestFormProps {
  locale: Locale;
  copy: FormsContent;
  clubEmail: string;
  eyebrow?: string;
  heading?: string;
}

const emptySubscribe = () => () => {};

export function TrialRequestForm({
  locale,
  copy,
  clubEmail,
  eyebrow,
  heading,
}: TrialRequestFormProps) {
  const transport = useFormTransport();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const dateOptions = useMemo(
    () => (isClient
      ? getUpcomingTrialDateOptions(locale)
      : getStaticTrialDateOptions(locale)),
    [isClient, locale],
  );
  const defaultDateValue = dateOptions[0]?.value ?? "";

  const form = useAppForm({
    defaultValues: TRIAL_DEFAULT_VALUES,
    validators: {
      onBlur: trialFormSchema,
      onSubmit: trialFormSchema,
    },
    onSubmitInvalid: ({ formApi }) => {
      const keys = Object.keys(formApi.state.errorMap.onSubmit ?? {});
      transport.focusFirstInvalid(keys, "trial");
    },
    onSubmit: async ({ value }) => {
      const parsed = trialPayloadSchema.parse({
        kind: "trial",
        locale,
        ...value,
        phone: value.contactMethod === "phone"
          ? value.phone
          : "",
        email: value.contactMethod === "email"
          ? value.email
          : "",
        preferredDate: value.preferredDate || defaultDateValue,
        website: transport.website,
        startedAt: transport.startedAt,
      });
      await transport.submitPayload(parsed, formatTrialText(parsed));
    },
  });

  return (
    <FormShell
      transport={transport}
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
      onReset={() => {
        form.reset();
        transport.reset();
      }}
      honeypotId="trial-website"
      copy={copy}
      clubEmail={clubEmail}
      successMessage={copy.trialSuccess}
      submitLabel={copy.submitTrial}
      header={eyebrow || heading
        ? (
            <div className="flex flex-col gap-1.5">
              {eyebrow && <p className="type-label text-primary">{eyebrow}</p>}
              {heading && <h3 className="type-h3 text-foreground">{heading}</h3>}
            </div>
          )
        : undefined}
    >
      <TrialFieldsSection form={form} copy={copy} dateOptions={dateOptions} />
      <form.AppField name="consent">
        {field => <field.ConsentField id="trial-consent" locale={locale} copy={copy} />}
      </form.AppField>
    </FormShell>
  );
}
