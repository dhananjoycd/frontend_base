"use client";

import { Controller, useFormContext } from "react-hook-form";

import { FormField } from "@/components/forms/form-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SelectOption {
  label: string;
  value: string;
}

interface ControlledSelectProps {
  name: string;
  label: string;
  placeholder?: string;
  description?: string;
  required?: boolean;
  options: SelectOption[];
}

export function ControlledSelect({
  name,
  label,
  placeholder,
  description,
  required = false,
  options,
}: Readonly<ControlledSelectProps>): React.JSX.Element {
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
          description={description}
          error={typeof error === "string" ? error : undefined}
          required={required}
        >
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <SelectTrigger>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
      )}
    />
  );
}
