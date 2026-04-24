"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { AppForm, useZodForm } from "@/components/forms/form";
import { FormActions } from "@/components/forms/form-actions";
import { ControlledCheckbox } from "@/components/forms/controlled-checkbox";
import { ControlledInput } from "@/components/forms/controlled-input";
import { FormField } from "@/components/forms/form-field";
import { PasswordInput } from "@/components/forms/password-input";
import { AuthFormShell, AuthInlineLink } from "@/features/auth/components/auth-form-shell";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas/register-schema";
import { applyServerErrors, toServerFormError } from "@/lib/validations/form-errors";
import { normalizeError } from "@/lib/api/errors";
import { authService } from "@/services/auth.service";

export function RegisterForm(): React.JSX.Element {
  const router = useRouter();
  const [serverMessage, setServerMessage] = useState<string | undefined>();
  const form = useZodForm(registerSchema, {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const handleSubmit = async (values: RegisterFormValues): Promise<void> => {
    setServerMessage(undefined);
    try {
      const response = await authService.register(values);
      setServerMessage(response.data.message);
      router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
    } catch (error) {
      const normalized = normalizeError(error);
      applyServerErrors(form.setError, toServerFormError<RegisterFormValues>(normalized));
      setServerMessage(normalized.message);
    }
  };

  return (
    <AppForm
      schema={registerSchema}
      defaultValues={form.getValues()}
      form={form}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <AuthFormShell
        serverMessage={serverMessage}
        footer={
          <>
            Already have an account? <AuthInlineLink href="/login">Sign in</AuthInlineLink>
          </>
        }
      >
        <ControlledInput
          name="fullName"
          label="Full name"
          placeholder="Alex Morgan"
          autoComplete="name"
          required
        />
        <ControlledInput
          name="email"
          label="Email"
          placeholder="name@example.com"
          autoComplete="email"
          required
        />
        <FormField
          label="Password"
          htmlFor="register-password"
          required
          error={form.formState.errors.password?.message}
        >
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            {...form.register("password")}
          />
        </FormField>
        <FormField
          label="Confirm password"
          htmlFor="register-confirm-password"
          required
          error={form.formState.errors.confirmPassword?.message}
        >
          <PasswordInput
            id="register-confirm-password"
            autoComplete="new-password"
            {...form.register("confirmPassword")}
          />
        </FormField>
        <ControlledCheckbox
          name="acceptTerms"
          label="I agree to the usage terms and privacy expectations"
          description="Projects can replace this with their own legal copy later."
        />
        <p className="text-sm leading-6 text-muted-foreground">
          New accounts are created with the backend&apos;s default starter role and can be
          elevated later through backend-managed admin flows.
        </p>
        <FormActions
          submitLabel="Create account"
          isSubmitting={form.formState.isSubmitting}
        />
      </AuthFormShell>
    </AppForm>
  );
}
