import { cn } from "@/lib/utils/cn";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
}

export function AppShell({
  children,
  className,
}: Readonly<AppShellProps>): React.JSX.Element {
  return <div className={cn("app-shell", className)}>{children}</div>;
}
