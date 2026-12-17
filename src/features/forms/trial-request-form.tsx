"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import type { Locale } from "@/types/locale";
import { useAppForm } from "./form-context";
import { FormShell } from "./form-shell";
import { formatTrialText } from "./formatters";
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
}

export function TrialRequestForm({ locale, copy, clubEmail }: TrialRequestFormProps) {
  const transport = useFormTransport();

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
    >
      <TrialFieldsSection form={form} copy={copy} />
      <form.AppField name="consent">
        {field => <field.ConsentField id="trial-consent" locale={locale} copy={copy} />}
      </form.AppField>
    </FormShell>
  );
}
