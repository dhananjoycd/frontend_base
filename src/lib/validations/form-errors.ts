import type {
  FieldPath,
  FieldValues,
  Path,
  UseFormSetError,
} from "react-hook-form";

import type { NormalizedError } from "@/types/api";

export interface ServerFieldError<TFieldValues extends FieldValues> {
  field?: FieldPath<TFieldValues>;
  message: string;
}

export interface ServerFormError<TFieldValues extends FieldValues> {
  message?: string;
  fieldErrors?: ServerFieldError<TFieldValues>[];
}

export function toServerFormError<TFieldValues extends FieldValues>(
  error: NormalizedError,
): ServerFormError<TFieldValues> {
  return {
    message: error.message,
    fieldErrors: Object.entries(error.fieldErrors ?? {}).flatMap(([field, messages]) =>
      messages.map((message) => ({
        field: field as FieldPath<TFieldValues>,
        message,
      })),
    ),
  };
}

export function applyServerErrors<TFieldValues extends FieldValues>(
  setError: UseFormSetError<TFieldValues>,
  error: ServerFormError<TFieldValues>,
): void {
  error.fieldErrors?.forEach((fieldError) => {
    if (!fieldError.field) {
      return;
    }

    setError(fieldError.field, {
      type: "server",
      message: fieldError.message,
    });
  });

  if (error.message) {
    setError("root.serverError" as Path<TFieldValues>, {
      type: "server",
      message: error.message,
    });
  }
}
