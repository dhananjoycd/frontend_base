import { AuthShell } from "@/components/layout/auth-shell";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage(): React.JSX.Element {
  return (
    <AuthShell
      title="Create account"
      description="Set up access for a future app, dashboard, or client portal."
    >
      <RegisterForm />
    </AuthShell>
  );
}
