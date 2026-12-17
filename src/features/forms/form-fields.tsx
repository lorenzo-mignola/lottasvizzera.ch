"use client";

import type { ComponentPropsWithoutRef } from "react";
import type { FormsContent } from "@/content/shared/forms/get";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFieldContext } from "./form-context";
import { resolveFieldError } from "./use-form-transport";

type InputPassthrough = Pick<
  ComponentPropsWithoutRef<typeof Input>,
  "type" | "inputMode" | "autoComplete" | "placeholder" | "min" | "max" | "list"
>;

interface FormTextFieldProps extends InputPassthrough {
  id: string;
  label: string;
  copy: FormsContent;
  description?: string;
  className?: string;
  inputClassName?: string;
}

export function FormTextField({
  id,
  label,
  copy,
  description,
  className,
  inputClassName,
  ...inputProps
}: FormTextFieldProps) {
  const field = useFieldContext<string>();
  const error = field.state.meta.isTouched
    ? resolveFieldError(field.state.meta.errors, copy)
    : undefined;
  const hasError = Boolean(error);
  const describedBy = hasError
    ? `${id}-err`
    : description
      ? `${id}-hint`
      : undefined;

  return (
    <Field className={className} data-invalid={hasError || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        {...inputProps}
        id={id}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={e => field.handleChange(e.target.value)}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        className={inputClassName}
      />
      {description && <FieldDescription id={`${id}-hint`}>{description}</FieldDescription>}
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </Field>
  );
}

interface FormTextareaFieldProps {
  id: string;
  label: string;
  copy: FormsContent;
  rows?: number;
  placeholder?: string;
  className?: string;
}

export function FormTextareaField({
  id,
  label,
  copy,
  rows,
  placeholder,
  className,
}: FormTextareaFieldProps) {
  const field = useFieldContext<string>();
  const error = field.state.meta.isTouched
    ? resolveFieldError(field.state.meta.errors, copy)
    : undefined;
  const hasError = Boolean(error);

  return (
    <Field className={className} data-invalid={hasError || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        name={field.name}
        rows={rows}
        placeholder={placeholder}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={e => field.handleChange(e.target.value)}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError
          ? `${id}-err`
          : undefined}
      />
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </Field>
  );
}
