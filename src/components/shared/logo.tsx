import type { Route } from "next";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";

interface LogoProps {
  className?: string;
  href?: Route;
  withBadge?: boolean;
}

export function Logo({
  className,
  href = "/",
  withBadge = false,
}: Readonly<LogoProps>): React.JSX.Element {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-3 text-sm font-medium", className)}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
        <span className="h-4 w-4 rounded-full bg-primary" />
      </span>
      <span className="flex flex-col">
        <span className="font-display text-base font-semibold tracking-tight">
          {siteConfig.name}
        </span>
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Starter Framework</span>
          {withBadge ? <Badge variant="outline">v1</Badge> : null}
        </span>
      </span>
    </Link>
  );
}
