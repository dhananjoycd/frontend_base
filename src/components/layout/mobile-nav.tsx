"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { navigationConfig } from "@/config/navigation";
import { Logo } from "@/components/shared/logo";
import { AppNavItem } from "@/components/layout/nav-item";

interface MobileNavProps {
  currentPath: string;
}

export function MobileNav({
  currentPath,
}: Readonly<MobileNavProps>): React.JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card text-foreground shadow-sm"
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open ? (
        <div className="absolute inset-x-0 top-[calc(100%+0.75rem)] z-40 px-4">
          <div className="rounded-[1.75rem] border border-border bg-background p-4 shadow-lg">
            <div className="mb-4 border-b border-border pb-4">
              <Logo href="/dashboard" />
            </div>
            <nav className="space-y-2">
              {navigationConfig.dashboard.map((item) => (
                <div key={item.href} onClick={() => setOpen(false)}>
                  <AppNavItem item={item} active={currentPath === item.href} />
                </div>
              ))}
            </nav>
            <div className="mt-4 border-t border-border pt-4">
              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Signed in as Demo User
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
