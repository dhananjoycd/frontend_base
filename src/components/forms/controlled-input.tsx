"use client";

import { Controller, useFormContext } from "react-hook-form";

import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";

interface ControlledInputProps extends React.ComponentProps<typeof Input> {
  name: string;
  label: string;
  description?: string;
  required?: boolean;
}

export function ControlledInput({
  name,
  label,
  description,
  required = false,
  id,
  ...props
}: Readonly<ControlledInputProps>): React.JSX.Element {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormField
          label={label}
          htmlFor={id ?? name}
          description={description}
          error={typeof error === "string" ? error : undefined}
          required={required}
        >
          <Input id={id ?? name} {...props} {...field} value={field.value ?? ""} />
        </FormField>
      )}
    />
  );
}
