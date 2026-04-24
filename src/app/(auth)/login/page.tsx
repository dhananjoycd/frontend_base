import { AuthShell } from "@/components/layout/auth-shell";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage(): React.JSX.Element {
  return (
    <AuthShell
      title="Sign in"
      description="Access your workspace through a reusable authentication entry point."
    >
      <LoginForm />
    </AuthShell>
  );
}
