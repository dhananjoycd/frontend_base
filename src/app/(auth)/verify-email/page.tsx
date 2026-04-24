import { AuthShell } from "@/components/layout/auth-shell";
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form";

export default function VerifyEmailPage(): React.JSX.Element {
  return (
    <AuthShell
      title="Verify email"
      description="Complete or resend email verification through the live backend auth contract."
    >
      <VerifyEmailForm />
    </AuthShell>
  );
}
