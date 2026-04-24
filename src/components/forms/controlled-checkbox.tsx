"use client";

import { Controller, useFormContext } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { FormMessage } from "@/components/forms/form-message";

interface ControlledCheckboxProps {
  name: string;
  label: string;
  description?: string;
}

export function ControlledCheckbox({
  name,
  label,
  description,
}: Readonly<ControlledCheckboxProps>): React.JSX.Element {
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
        <div className="space-y-2">
          <label className="flex items-start gap-3 rounded-[1.5rem] border border-border bg-background px-4 py-3 shadow-sm">
            <Checkbox
              checked={Boolean(field.value)}
              onCheckedChange={field.onChange}
              className="mt-0.5"
            />
            <span className="space-y-1">
              <span className="block text-sm font-medium text-foreground">{label}</span>
              {description ? (
                <span className="block text-sm leading-6 text-muted-foreground">
                  {description}
                </span>
              ) : null}
            </span>
          </label>
          <FormMessage message={typeof error === "string" ? error : undefined} />
        </div>
      )}
    />
  );
}
