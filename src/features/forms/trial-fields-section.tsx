"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import { FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { withForm } from "./form-context";
import { TRIAL_DEFAULT_VALUES } from "./trial-schema";

export const TrialFieldsSection = withForm({
  defaultValues: TRIAL_DEFAULT_VALUES,
  props: {} as { copy: FormsContent },
  render: function Render({ form, copy }) {
    return (
      <>
        <form.AppField name="participantName">
          {field => (
            <field.FormTextField
              id="trial-participantName"
              label={copy.fields.trialParticipantName}
              placeholder={copy.fields.trialParticipantNamePlaceholder}
              autoComplete="name"
              copy={copy}
            />
          )}
        </form.AppField>

        <form.AppField name="ageGroup">
          {field => (
            <FieldSet>
              <FieldLegend variant="label">{copy.fields.trialAgeGroupLegend}</FieldLegend>
              <RadioGroup
                value={field.state.value}
                onValueChange={value => field.handleChange(value as "youth" | "adult")}
                className="grid gap-3 sm:grid-cols-2"
              >
                <FieldLabel
                  htmlFor="trial-age-youth"
                  className="flex min-h-12 cursor-pointer items-center gap-3 border border-border bg-background px-4 py-3 font-normal text-foreground has-data-checked:border-primary"
                >
                  <RadioGroupItem id="trial-age-youth" value="youth" />
                  <span>{copy.fields.trialAgeYouth}</span>
                </FieldLabel>
                <FieldLabel
                  htmlFor="trial-age-adult"
                  className="flex min-h-12 cursor-pointer items-center gap-3 border border-border bg-background px-4 py-3 font-normal text-foreground has-data-checked:border-primary"
                >
                  <RadioGroupItem id="trial-age-adult" value="adult" />
                  <span>{copy.fields.trialAgeAdult}</span>
                </FieldLabel>
              </RadioGroup>
            </FieldSet>
          )}
        </form.AppField>

        <div className="grid gap-6 sm:grid-cols-2">
          <form.AppField name="email">
            {field => (
              <field.FormTextField id="trial-email" label={copy.fields.email} type="email" autoComplete="email" copy={copy} />
            )}
          </form.AppField>
          <form.AppField name="phone">
            {field => (
              <field.FormTextField id="trial-phone" label={copy.fields.phone} type="tel" autoComplete="tel" copy={copy} />
            )}
          </form.AppField>
        </div>

        <form.AppField name="preferredDate">
          {field => (
            <field.FormTextField
              id="trial-preferredDate"
              label={copy.fields.trialPreferredDate}
              placeholder={copy.fields.trialPreferredDatePlaceholder}
              copy={copy}
            />
          )}
        </form.AppField>

        <form.AppField name="notes">
          {field => (
            <field.FormTextareaField
              id="trial-notes"
              label={copy.fields.trialNotes}
              rows={3}
              placeholder={copy.fields.trialNotesPlaceholder}
              copy={copy}
            />
          )}
        </form.AppField>
      </>
    );
  },
});
