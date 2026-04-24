import { AuthShell } from "@/components/layout/auth-shell";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage(): React.JSX.Element {
  return (
    <AuthShell
      title="Forgot password"
      description="Request a backend-issued password reset link through the shared auth flow."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
