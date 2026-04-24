import Link from "next/link";

import { cn } from "@/lib/utils/cn";
import type { NavItem } from "@/types/navigation";

interface AppNavItemProps {
  item: NavItem;
  active?: boolean;
  compact?: boolean;
}

export function AppNavItem({
  item,
  active = false,
  compact = false,
}: Readonly<AppNavItemProps>): React.JSX.Element {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex rounded-2xl border border-transparent px-4 py-3 transition-colors",
        active
          ? "border-border bg-secondary text-foreground"
          : "text-muted-foreground hover:border-border hover:bg-secondary/60 hover:text-foreground",
        compact && "px-3 py-2",
      )}
    >
      <span className="flex flex-col gap-1">
        <span className="text-sm font-medium">{item.title}</span>
        {item.description && !compact ? (
          <span className="text-xs text-muted-foreground">{item.description}</span>
        ) : null}
      </span>
    </Link>
  );
}
