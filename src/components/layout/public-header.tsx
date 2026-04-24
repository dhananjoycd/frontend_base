import Link from "next/link";

import { navigationConfig } from "@/config/navigation";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

export function PublicHeader(): React.JSX.Element {
  return (
    <header className="border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="container flex min-h-16 items-center justify-between gap-6 py-3">
        <Logo withBadge />
        <nav className="hidden items-center gap-6 md:flex">
          {navigationConfig.public.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="outline" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
