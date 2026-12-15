"use client";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { ConsentField } from "./consent-field";
import { FormTextareaField, FormTextField } from "./form-fields";

export const { fieldContext, formContext, useFieldContext, useFormContext }
  = createFormHookContexts();

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    FormTextField,
    FormTextareaField,
    ConsentField,
  },
  formComponents: {},
});
