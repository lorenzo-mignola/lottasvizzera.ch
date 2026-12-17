"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import type { Locale } from "@/types/locale";
import { EventContactSection } from "./event-contact-section";
import { EventDetailsSection } from "./event-details-section";
import { useAppForm } from "./form-context";
import { FormShell } from "./form-shell";
import { formatEventText } from "./formatters";
import {
  EVENT_DEFAULT_VALUES,
  eventFormSchema,
  eventPayloadSchema,
} from "./schema";
import { useFormTransport } from "./use-form-transport";

interface EventRequestFormProps {
  locale: Locale;
  copy: FormsContent;
  clubEmail: string;
}

export function EventRequestForm({ locale, copy, clubEmail }: EventRequestFormProps) {
  const transport = useFormTransport();

  const form = useAppForm({
    defaultValues: EVENT_DEFAULT_VALUES,
    validators: {
      onBlur: eventFormSchema,
      onSubmit: eventFormSchema,
    },
    onSubmitInvalid: ({ formApi }) => {
      const keys = Object.keys(formApi.state.errorMap.onSubmit ?? {});
      transport.focusFirstInvalid(keys, "event");
    },
    onSubmit: async ({ value }) => {
      const parsed = eventPayloadSchema.parse({
        kind: "event",
        locale,
        ...value,
        website: transport.website,
        startedAt: transport.startedAt,
      });
      await transport.submitPayload(parsed, formatEventText(parsed));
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
      honeypotId="event-website"
      copy={copy}
      clubEmail={clubEmail}
      successMessage={copy.eventSuccess}
      submitLabel={copy.submitEvent}
    >
      <EventDetailsSection form={form} copy={copy} />
      <EventContactSection form={form} copy={copy} />
      <form.AppField name="consent">
        {field => <field.ConsentField id="event-consent" locale={locale} copy={copy} />}
      </form.AppField>
    </FormShell>
  );
}
