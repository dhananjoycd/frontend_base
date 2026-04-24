"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { AppForm, useZodForm } from "@/components/forms/form";
import { FormActions } from "@/components/forms/form-actions";
import { ControlledCheckbox } from "@/components/forms/controlled-checkbox";
import { ControlledInput } from "@/components/forms/controlled-input";
import { FormField } from "@/components/forms/form-field";
import { PasswordInput } from "@/components/forms/password-input";
import { AuthFormShell, AuthInlineLink } from "@/features/auth/components/auth-form-shell";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/login-schema";
import { applyServerErrors, toServerFormError } from "@/lib/validations/form-errors";
import { normalizeError } from "@/lib/api/errors";
import { queryKeys } from "@/lib/query/query-keys";
import { authService } from "@/services/auth.service";

export function LoginForm(): React.JSX.Element {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [serverMessage, setServerMessage] = useState<string | undefined>();
  const form = useZodForm(loginSchema, {
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleSubmit = async (values: LoginFormValues): Promise<void> => {
    setServerMessage(undefined);
    try {
      const response = await authService.login(values);
      await queryClient.invalidateQueries({
        queryKey: queryKeys.auth.session(),
      });
      setServerMessage(response.data.message);
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      const normalized = normalizeError(error);
      applyServerErrors(form.setError, toServerFormError<LoginFormValues>(normalized));
      setServerMessage(normalized.message);
    }
  };

  return (
    <AppForm
      schema={loginSchema}
      defaultValues={form.getValues()}
      form={form}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <AuthFormShell
        serverMessage={serverMessage}
        footer={
          <>
            Don&apos;t have an account? <AuthInlineLink href="/register">Register</AuthInlineLink>
          </>
        }
      >
        <ControlledInput
          name="email"
          label="Email"
          placeholder="name@example.com"
          autoComplete="email"
          required
        />
        <FormField
          label="Password"
          htmlFor="login-password"
          required
          error={form.formState.errors.password?.message}
        >
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            {...form.register("password")}
          />
        </FormField>
        <ControlledCheckbox name="rememberMe" label="Keep me signed in on this device" />
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <FormActions submitLabel="Sign in" isSubmitting={form.formState.isSubmitting} />
      </AuthFormShell>
    </AppForm>
  );
}
