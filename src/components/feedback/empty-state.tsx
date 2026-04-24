import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";

import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  className,
}: Readonly<EmptyStateProps>): React.JSX.Element {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[2rem] border border-dashed border-border bg-card/60 p-8 text-center shadow-sm",
        className,
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
        <Icon className="h-6 w-6 text-foreground" />
      </span>
      <div className="space-y-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
