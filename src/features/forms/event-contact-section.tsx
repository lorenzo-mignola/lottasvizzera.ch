"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import { withForm } from "./form-context";
import { EVENT_DEFAULT_VALUES } from "./schema";

export const EventContactSection = withForm({
  defaultValues: EVENT_DEFAULT_VALUES,
  props: {} as { copy: FormsContent },
  render: function Render({ form, copy }) {
    return (
      <>
        <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
          <form.AppField name="firstName">
            {field => (
              <field.FormTextField
                id="event-firstName"
                label={copy.fields.firstName}
                copy={copy}
                autoComplete="given-name"
              />
            )}
          </form.AppField>
          <form.AppField name="lastName">
            {field => (
              <field.FormTextField
                id="event-lastName"
                label={copy.fields.lastName}
                copy={copy}
                autoComplete="family-name"
              />
            )}
          </form.AppField>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <form.AppField name="phone">
            {field => (
              <field.FormTextField
                id="event-phone"
                label={copy.fields.eventPhone}
                copy={copy}
                type="tel"
                autoComplete="tel"
              />
            )}
          </form.AppField>
          <form.AppField name="email">
            {field => (
              <field.FormTextField
                id="event-email"
                label={copy.fields.email}
                copy={copy}
                type="email"
                autoComplete="email"
              />
            )}
          </form.AppField>
        </div>
      </>
    );
  },
});
