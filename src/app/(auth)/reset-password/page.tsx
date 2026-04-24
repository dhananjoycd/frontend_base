import { AuthShell } from "@/components/layout/auth-shell";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export default function ResetPasswordPage(): React.JSX.Element {
  return (
    <AuthShell
      title="Reset password"
      description="Complete password updates with the reset token returned by the backend email flow."
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
