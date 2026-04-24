"use client";

import { useState } from "react";

import { AppForm, useZodForm } from "@/components/forms/form";
import { FormActions } from "@/components/forms/form-actions";
import { ControlledInput } from "@/components/forms/controlled-input";
import { AuthFormShell, AuthInlineLink } from "@/features/auth/components/auth-form-shell";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/features/auth/schemas/forgot-password-schema";
import { applyServerErrors, toServerFormError } from "@/lib/validations/form-errors";
import { normalizeError } from "@/lib/api/errors";
import { authService } from "@/services/auth.service";

export function ForgotPasswordForm(): React.JSX.Element {
  const [serverMessage, setServerMessage] = useState<string | undefined>();
  const form = useZodForm(forgotPasswordSchema, {
    email: "",
  });

  const handleSubmit = async (values: ForgotPasswordFormValues): Promise<void> => {
    setServerMessage(undefined);
    try {
      const response = await authService.forgotPassword(values);
      setServerMessage(response.data.message);
    } catch (error) {
      const normalized = normalizeError(error);
      applyServerErrors(form.setError, toServerFormError<ForgotPasswordFormValues>(normalized));
      setServerMessage(normalized.message);
    }
  };

  return (
    <AppForm
      schema={forgotPasswordSchema}
      defaultValues={form.getValues()}
      form={form}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <AuthFormShell
        serverMessage={serverMessage}
        footer={
          <>
            Remembered your password? <AuthInlineLink href="/login">Sign in</AuthInlineLink>
          </>
        }
      >
        <ControlledInput
          name="email"
          label="Email"
          placeholder="name@example.com"
          autoComplete="email"
          required
          description="If the account exists, the backend will send a reset link to this address."
        />
        <FormActions
          submitLabel="Send recovery link"
          isSubmitting={form.formState.isSubmitting}
        />
      </AuthFormShell>
    </AppForm>
  );
}
