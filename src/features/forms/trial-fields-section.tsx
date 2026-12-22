"use client";

import type { TrialDateOption } from "./trial-dates";
import type { FormsContent } from "@/content/shared/forms/get";
import { ChevronDown } from "lucide-react";
import { FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { withForm } from "./form-context";
import { TrialContactField } from "./trial-contact-field";
import { TRIAL_DEFAULT_VALUES } from "./trial-schema";

const RADIO_CARD_CLASS = "flex min-h-12 w-full cursor-pointer items-center gap-3 border border-border bg-background px-4 py-3 font-normal text-foreground has-data-checked:border-primary";

export const TrialFieldsSection = withForm({
  defaultValues: TRIAL_DEFAULT_VALUES,
  props: {} as { copy: FormsContent; dateOptions: TrialDateOption[] },
  render: function Render({ form, copy, dateOptions }) {
    const defaultDateValue = dateOptions[0]?.value ?? "";

    return (
      <>
        <form.AppField name="ageGroup">
          {field => (
            <FieldSet>
              <FieldLegend variant="label">{copy.fields.trialAgeGroupLegend}</FieldLegend>
              <RadioGroup
                value={field.state.value}
                onValueChange={value => field.handleChange(value as "youth" | "adult")}
                className="grid gap-3 sm:grid-cols-2"
              >
                <FieldLabel htmlFor="trial-age-youth" className={RADIO_CARD_CLASS}>
                  <RadioGroupItem id="trial-age-youth" value="youth" />
                  <span>{copy.fields.trialAgeYouth}</span>
                </FieldLabel>
                <FieldLabel htmlFor="trial-age-adult" className={RADIO_CARD_CLASS}>
                  <RadioGroupItem id="trial-age-adult" value="adult" />
                  <span>{copy.fields.trialAgeAdult}</span>
                </FieldLabel>
              </RadioGroup>
            </FieldSet>
          )}
        </form.AppField>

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

        <TrialContactField form={form} copy={copy} />

        <form.AppField name="preferredDate">
          {field => (
            <FieldSet>
              <FieldLegend variant="label">{copy.fields.trialPreferredDate}</FieldLegend>
              <RadioGroup
                value={field.state.value || defaultDateValue}
                onValueChange={value => field.handleChange(String(value))}
                className="grid gap-3 sm:grid-cols-3"
              >
                {dateOptions.map(option => (
                  <FieldLabel
                    key={option.id}
                    htmlFor={`trial-date-${option.id}`}
                    className="flex min-h-12 w-full cursor-pointer items-center gap-2.5 border border-border bg-background px-3.5 py-3 font-normal text-foreground tabular-nums has-data-checked:border-primary"
                  >
                    <RadioGroupItem id={`trial-date-${option.id}`} value={option.value} />
                    <span>{option.label}</span>
                  </FieldLabel>
                ))}
              </RadioGroup>
            </FieldSet>
          )}
        </form.AppField>

        <details className="group border-t border-border pt-4">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 type-small font-medium text-foreground transition-colors hover:text-primary">
            <ChevronDown
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180"
              aria-hidden="true"
            />
            <span>{copy.fields.trialNotesToggle}</span>
          </summary>
          <div className="pt-3">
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
          </div>
        </details>
      </>
    );
  },
});
