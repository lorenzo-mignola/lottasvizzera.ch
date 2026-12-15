"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import { withForm } from "./form-context";
import { MEMBERSHIP_DEFAULT_VALUES } from "./schema";

export const MembershipIdentitySection = withForm({
  defaultValues: MEMBERSHIP_DEFAULT_VALUES,
  props: {} as { copy: FormsContent },
  render: function Render({ form, copy }) {
    const f = copy.fields;

    return (
      <>
        <div className="grid gap-6 sm:grid-cols-2">
          <form.AppField name="firstName">
            {field => (
              <field.FormTextField id="membership-firstName" label={f.firstName} copy={copy} autoComplete="given-name" />
            )}
          </form.AppField>
          <form.AppField name="lastName">
            {field => (
              <field.FormTextField id="membership-lastName" label={f.lastName} copy={copy} autoComplete="family-name" />
            )}
          </form.AppField>
        </div>

        <form.AppField name="street">
          {field => (
            <field.FormTextField id="membership-street" label={f.street} copy={copy} autoComplete="street-address" />
          )}
        </form.AppField>

        <div className="grid gap-6 sm:grid-cols-3">
          <form.AppField name="postalCode">
            {field => (
              <field.FormTextField
                id="membership-postalCode"
                label={f.postalCode}
                copy={copy}
                autoComplete="postal-code"
                inputMode="numeric"
              />
            )}
          </form.AppField>
          <form.AppField name="city">
            {field => (
              <field.FormTextField
                id="membership-city"
                label={f.city}
                copy={copy}
                autoComplete="address-level2"
                className="sm:col-span-2"
              />
            )}
          </form.AppField>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <form.AppField name="birthDate">
            {field => (
              <field.FormTextField id="membership-birthDate" label={f.birthDate} copy={copy} type="date" />
            )}
          </form.AppField>
          <form.AppField name="phone">
            {field => (
              <field.FormTextField id="membership-phone" label={f.phone} copy={copy} type="tel" autoComplete="tel" />
            )}
          </form.AppField>
        </div>

        <form.AppField name="email">
          {field => (
            <field.FormTextField id="membership-email" label={f.email} copy={copy} type="email" autoComplete="email" />
          )}
        </form.AppField>
      </>
    );
  },
});
