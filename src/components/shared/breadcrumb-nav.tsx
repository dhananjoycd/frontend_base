"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { breadcrumbConfig } from "@/config/navigation";
import type { BreadcrumbItem } from "@/types/navigation";
import { cn } from "@/lib/utils/cn";

function getBreadcrumbs(pathname: string): BreadcrumbItem[] {
  return (
    breadcrumbConfig[pathname] ?? [
      {
        label: "Dashboard",
        href: "/dashboard",
      },
    ]
  );
}

interface BreadcrumbNavProps {
  className?: string;
}

export function BreadcrumbNav({
  className,
}: Readonly<BreadcrumbNavProps>): React.JSX.Element {
  const pathname = usePathname();
  const items = getBreadcrumbs(pathname);

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn("flex flex-wrap items-center gap-2 text-sm text-muted-foreground")}>
        {items.map((item, index) => {
          const showDivider = index > 0;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {showDivider ? <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" /> : null}
              {item.current || !item.href ? (
                <span className="font-medium text-foreground">{item.label}</span>
              ) : (
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
