"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

import { AppForm, useZodForm } from "@/components/forms/form";
import { FormActions } from "@/components/forms/form-actions";
import { FormField } from "@/components/forms/form-field";
import { PasswordInput } from "@/components/forms/password-input";
import { AuthFormShell, AuthInlineLink } from "@/features/auth/components/auth-form-shell";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/features/auth/schemas/reset-password-schema";
import { applyServerErrors, toServerFormError } from "@/lib/validations/form-errors";
import { normalizeError } from "@/lib/api/errors";
import { authService } from "@/services/auth.service";

export function ResetPasswordForm(): React.JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("token") ?? undefined;
  const [serverMessage, setServerMessage] = useState<string | undefined>();
  const form = useZodForm(resetPasswordSchema, {
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (values: ResetPasswordFormValues): Promise<void> => {
    setServerMessage(undefined);
    try {
      const response = await authService.resetPassword({
        ...values,
        token: resetToken,
      });
      setServerMessage(response.data.message);
      router.push("/login?reset=success");
    } catch (error) {
      const normalized = normalizeError(error);
      applyServerErrors(form.setError, toServerFormError<ResetPasswordFormValues>(normalized));
      setServerMessage(normalized.message);
    }
  };

  return (
    <AppForm
      schema={resetPasswordSchema}
      defaultValues={form.getValues()}
      form={form}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <AuthFormShell
        serverMessage={serverMessage}
        footer={
          <>
            Need a fresh link?{" "}
            <AuthInlineLink href="/forgot-password">Request again</AuthInlineLink>
          </>
        }
      >
        {!resetToken ? (
          <p className="text-sm leading-6 text-muted-foreground">
            Open this page from the password-reset email so the backend reset token is
            available.
          </p>
        ) : null}
        <FormField
          label="New password"
          htmlFor="reset-password"
          required
          error={form.formState.errors.password?.message}
        >
          <PasswordInput
            id="reset-password"
            autoComplete="new-password"
            {...form.register("password")}
          />
        </FormField>
        <FormField
          label="Confirm new password"
          htmlFor="reset-confirm-password"
          required
          error={form.formState.errors.confirmPassword?.message}
        >
          <PasswordInput
            id="reset-confirm-password"
            autoComplete="new-password"
            {...form.register("confirmPassword")}
          />
        </FormField>
        <FormActions
          submitLabel="Update password"
          isSubmitting={form.formState.isSubmitting}
          submitDisabled={!resetToken}
        />
      </AuthFormShell>
    </AppForm>
  );
}
