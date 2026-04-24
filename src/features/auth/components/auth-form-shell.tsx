import type { Route } from "next";
import Link from "next/link";

import { FormMessage } from "@/components/forms/form-message";
import { Separator } from "@/components/ui/separator";

interface AuthFormShellProps {
  children: React.ReactNode;
  serverMessage?: string;
  footer?: React.ReactNode;
}

export function AuthFormShell({
  children,
  serverMessage,
  footer,
}: Readonly<AuthFormShellProps>): React.JSX.Element {
  return (
    <div className="space-y-6">
      <FormMessage message={serverMessage} />
      <div className="space-y-5">{children}</div>
      {footer ? (
        <>
          <Separator />
          <div className="text-sm leading-6 text-muted-foreground">{footer}</div>
        </>
      ) : null}
      <p className="text-xs leading-6 text-muted-foreground">
        This auth surface is wired for session-first backend integration and remains
        reusable across projects.
      </p>
    </div>
  );
}

export function AuthInlineLink({
  href,
  children,
}: Readonly<{
  href: Route;
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <Link href={href} className="font-medium text-foreground underline-offset-4 hover:underline">
      {children}
    </Link>
  );
}
