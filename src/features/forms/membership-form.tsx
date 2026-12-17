"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import type { Locale } from "@/types/locale";
import { useAppForm } from "./form-context";
import { FormShell } from "./form-shell";
import { formatMembershipText } from "./formatters";
import { MembershipIdentitySection } from "./membership-identity-section";
import { MembershipTierSection } from "./membership-tier-section";
import {
  MEMBERSHIP_DEFAULT_VALUES,
  membershipFormSchema,
  membershipPayloadSchema,
} from "./schema";
import { useFormTransport } from "./use-form-transport";

interface MembershipFormProps {
  locale: Locale;
  copy: FormsContent;
  clubEmail: string;
}

export function MembershipForm({ locale, copy, clubEmail }: MembershipFormProps) {
  const transport = useFormTransport();

  const form = useAppForm({
    defaultValues: MEMBERSHIP_DEFAULT_VALUES,
    validators: {
      onBlur: membershipFormSchema,
      onSubmit: membershipFormSchema,
    },
    onSubmitInvalid: ({ formApi }) => {
      const keys = Object.keys(formApi.state.errorMap.onSubmit ?? {});
      transport.focusFirstInvalid(keys, "membership");
    },
    onSubmit: async ({ value }) => {
      const parsed = membershipPayloadSchema.parse({
        kind: "membership",
        locale,
        ...value,
        website: transport.website,
        startedAt: transport.startedAt,
      });
      await transport.submitPayload(parsed, formatMembershipText(parsed));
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
      honeypotId="membership-website"
      copy={copy}
      clubEmail={clubEmail}
      successMessage={copy.membershipSuccess}
      submitLabel={copy.submitMembership}
    >
      <MembershipTierSection form={form} copy={copy} />
      <MembershipIdentitySection form={form} copy={copy} />
      <form.AppField name="consent">
        {field => <field.ConsentField id="membership-consent" locale={locale} copy={copy} />}
      </form.AppField>
    </FormShell>
  );
}
