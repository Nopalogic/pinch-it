"use client";

import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
  FieldError as RHFFieldError,
} from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputPassword } from "@/components/ui/input-password";

type AuthFieldType = "text" | "email" | "password";

interface AuthFormFieldProps<TFieldValues extends FieldValues> {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues>;
  label: string;
  placeholder: string;
  type?: AuthFieldType;
}

/**
 * Generic controlled form field for auth forms.
 * Encapsulates the repeated Controller > Field > FieldLabel > Input > FieldError pattern.
 */
export function AuthFormField<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
}: AuthFormFieldProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className="gap-1">
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          {type === "password" ? (
            <InputPassword {...field} id={field.name} placeholder={placeholder} />
          ) : (
            <Input {...field} id={field.name} type={type} placeholder={placeholder} />
          )}
          {fieldState.invalid && (
            <FieldError errors={[fieldState.error as RHFFieldError]} />
          )}
        </Field>
      )}
    />
  );
}