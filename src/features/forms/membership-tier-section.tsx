"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import { FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { withForm } from "./form-context";
import { MEMBERSHIP_DEFAULT_VALUES } from "./schema";

export const MembershipTierSection = withForm({
  defaultValues: MEMBERSHIP_DEFAULT_VALUES,
  props: {} as { copy: FormsContent },
  render: function Render({ form, copy }) {
    function handleTypeChange(
      value: unknown,
      onChange: (next: "passive" | "supporter") => void,
    ) {
      const next = value === "supporter"
        ? "supporter"
        : "passive";
      onChange(next);
      const num = Number(form.getFieldValue("quota"));
      if (next === "supporter" && (!Number.isFinite(num) || num < 50)) {
        form.setFieldValue("quota", "50");
      }
      if (next === "passive" && (!Number.isFinite(num) || num === 50)) {
        form.setFieldValue("quota", "20");
      }
    }

    return (
      <>
        <FieldSet>
          <FieldLegend>{copy.fields.memberTypeLegend}</FieldLegend>
          <form.Field name="memberType">
            {field => (
              <RadioGroup
                value={field.state.value}
                onValueChange={value => handleTypeChange(value, field.handleChange)}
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
            )}
          </form.Field>
        </FieldSet>

        <form.Subscribe selector={state => state.values.memberType}>
          {memberType => (
            <form.AppField name="quota">
              {field => (
                <field.FormTextField
                  id="membership-quota"
                  label={copy.fields.quota}
                  description={copy.fields.quotaHint}
                  copy={copy}
                  type="number"
                  inputMode="numeric"
                  min={memberType === "supporter"
                    ? 50
                    : 20}
                  max={100000}
                  inputClassName="max-w-xs tabular-nums"
                />
              )}
            </form.AppField>
          )}
        </form.Subscribe>
      </>
    );
  },
});
