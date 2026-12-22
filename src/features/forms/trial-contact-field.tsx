"use client";

import type { TrialContactMethod } from "./trial-schema";
import type { FormsContent } from "@/content/shared/forms/get";
import { Mail, Phone } from "lucide-react";
import { FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { withForm } from "./form-context";
import { TRIAL_DEFAULT_VALUES } from "./trial-schema";

const RADIO_CARD_CLASS = "flex min-h-12 w-full cursor-pointer items-center gap-2.5 border border-border bg-background px-4 py-3 font-normal text-foreground has-data-checked:border-primary";

export const TrialContactField = withForm({
  defaultValues: TRIAL_DEFAULT_VALUES,
  props: {} as { copy: FormsContent },
  render: function Render({ form, copy }) {
    return (
      <div className="flex flex-col gap-4">
        <form.AppField name="contactMethod">
          {field => (
            <FieldSet>
              <FieldLegend variant="label">{copy.fields.trialContactMethodLegend}</FieldLegend>
              <RadioGroup
                value={field.state.value}
                onValueChange={value => field.handleChange(value as TrialContactMethod)}
                className="grid grid-cols-2 gap-3"
              >
                <FieldLabel htmlFor="trial-contact-phone" className={RADIO_CARD_CLASS}>
                  <RadioGroupItem id="trial-contact-phone" value="phone" />
                  <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{copy.fields.trialContactPhone}</span>
                </FieldLabel>
                <FieldLabel htmlFor="trial-contact-email" className={RADIO_CARD_CLASS}>
                  <RadioGroupItem id="trial-contact-email" value="email" />
                  <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{copy.fields.trialContactEmail}</span>
                </FieldLabel>
              </RadioGroup>
            </FieldSet>
          )}
        </form.AppField>

        <form.Subscribe selector={state => state.values.contactMethod}>
          {contactMethod => (
            contactMethod === "phone"
              ? (
                  <form.AppField name="phone">
                    {field => (
                      <field.FormTextField
                        id="trial-phone"
                        label={copy.fields.trialPhoneRequired}
                        placeholder={copy.fields.trialPhonePlaceholder}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        copy={copy}
                      />
                    )}
                  </form.AppField>
                )
              : (
                  <form.AppField name="email">
                    {field => (
                      <field.FormTextField
                        id="trial-email"
                        label={copy.fields.trialEmailRequired}
                        placeholder={copy.fields.trialEmailPlaceholder}
                        type="email"
                        autoComplete="email"
                        copy={copy}
                      />
                    )}
                  </form.AppField>
                )
          )}
        </form.Subscribe>
      </div>
    );
  },
});
