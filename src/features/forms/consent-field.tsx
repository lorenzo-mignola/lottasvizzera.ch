"use client";

import type { FormsContent } from "@/content/shared/forms/get";
import type { Locale } from "@/types/locale";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { routePath } from "@/lib/routes/helpers";
import { useFieldContext } from "./form-context";
import { resolveFieldError } from "./use-form-transport";

interface ConsentFieldProps {
  id: string;
  locale: Locale;
  copy: FormsContent;
}

export function ConsentField({ id, locale, copy }: ConsentFieldProps) {
  const field = useFieldContext<boolean>();
  const error = field.state.meta.isTouched
    ? resolveFieldError(field.state.meta.errors, copy)
    : undefined;
  const hasError = Boolean(error);

  return (
    <Field data-invalid={hasError || undefined}>
      <div className="flex items-start gap-3">
        <Checkbox
          id={id}
          checked={field.state.value}
          onCheckedChange={checked => field.handleChange(Boolean(checked))}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError
            ? `${id}-err`
            : undefined}
          className="mt-1"
        />
        <FieldLabel
          htmlFor={id}
          className="block cursor-pointer text-base leading-relaxed font-normal text-foreground"
        >
          {copy.consentPrefix}
          <Link
            href={routePath(locale, "privacy")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-4 hover:text-primary-hover"
          >
            {copy.privacyLinkLabel}
          </Link>
          {copy.consentSuffix}
        </FieldLabel>
      </div>
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </Field>
  );
}
