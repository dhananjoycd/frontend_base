import type { ReactNode } from "react";

import { SearchInput } from "@/components/shared/search-input";
import { cn } from "@/lib/utils/cn";

interface TableToolbarProps {
  title?: string;
  description?: string;
  searchPlaceholder?: string;
  actions?: ReactNode;
  className?: string;
}

export function TableToolbar({
  title = "Table",
  description = "Reusable toolbar for search, filters, and actions.",
  searchPlaceholder = "Search rows",
  actions,
  className,
}: Readonly<TableToolbarProps>): React.JSX.Element {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-[2rem] border border-border bg-card/90 p-5 shadow-sm md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="space-y-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <SearchInput placeholder={searchPlaceholder} />
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}
