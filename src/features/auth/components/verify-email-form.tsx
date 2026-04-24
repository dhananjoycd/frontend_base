"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { AppForm, useZodForm } from "@/components/forms/form";
import { FormActions } from "@/components/forms/form-actions";
import { ControlledInput } from "@/components/forms/controlled-input";
import { AuthFormShell, AuthInlineLink } from "@/features/auth/components/auth-form-shell";
import {
  verifyEmailSchema,
  type VerifyEmailFormValues,
} from "@/features/auth/schemas/verify-email-schema";
import { applyServerErrors, toServerFormError } from "@/lib/validations/form-errors";
import { normalizeError } from "@/lib/api/errors";
import { authService } from "@/services/auth.service";

export function VerifyEmailForm(): React.JSX.Element {
  const searchParams = useSearchParams();
  const verificationStatus = searchParams.get("status");
  const emailFromQuery = searchParams.get("email") ?? "";
  const [serverMessage, setServerMessage] = useState<string | undefined>(
    verificationStatus === "success"
      ? "Email verification completed. You can sign in now."
      : undefined,
  );
  const form = useZodForm(verifyEmailSchema, {
    email: emailFromQuery,
  });

  const handleSubmit = async (values: VerifyEmailFormValues): Promise<void> => {
    setServerMessage(undefined);
    try {
      const response = await authService.verifyEmail(values);
      setServerMessage(response.data.message);
    } catch (error) {
      const normalized = normalizeError(error);
      applyServerErrors(form.setError, toServerFormError<VerifyEmailFormValues>(normalized));
      setServerMessage(normalized.message);
    }
  };

  return (
    <AppForm
      schema={verifyEmailSchema}
      defaultValues={form.getValues()}
      form={form}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <AuthFormShell
        serverMessage={serverMessage}
        footer={
          <>
            Already verified? <AuthInlineLink href="/login">Go to sign in</AuthInlineLink>
          </>
        }
      >
        <ControlledInput
          name="email"
          label="Email"
          placeholder="name@example.com"
          autoComplete="email"
          required
          description="Use the address that should receive a verification link."
        />
        <FormActions
          submitLabel="Resend verification"
          isSubmitting={form.formState.isSubmitting}
        />
      </AuthFormShell>
    </AppForm>
  );
}
