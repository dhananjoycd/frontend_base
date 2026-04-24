import { Logo } from "@/components/shared/logo";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card } from "@/components/ui/card";

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function AuthShell({
  title,
  description,
  children,
}: Readonly<AuthShellProps>): React.JSX.Element {
  return (
    <div className="container flex min-h-screen max-w-6xl items-center justify-center py-10">
      <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="hidden p-10 lg:flex lg:flex-col lg:justify-between">
          <Logo />
          <div className="space-y-4">
            <StatusBadge tone="pending" label="Auth Surface" />
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Access Layer
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight">
              Reusable auth surfaces for future products.
            </h1>
            <p className="max-w-md text-sm leading-7 text-muted-foreground">
              This layout is intentionally neutral so it can support login, account
              onboarding, verification, and recovery flows without coupling to a
              specific product identity.
            </p>
          </div>
        </Card>
        <Card className="p-6 md:p-10">
          <div className="mx-auto max-w-md space-y-8">
            <div className="space-y-3">
              <Logo className="lg:hidden" />
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                Authentication
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">{title}</h2>
              <p className="text-sm leading-7 text-muted-foreground">{description}</p>
            </div>
            {children}
          </div>
        </Card>
      </div>
    </div>
  );
}
