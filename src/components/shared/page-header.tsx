import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: Readonly<PageHeaderProps>): React.JSX.Element {
  return (
    <header
      className={cn(
        "flex flex-col gap-6 rounded-[2rem] border border-border bg-card/90 p-6 shadow-sm md:flex-row md:items-end md:justify-between md:p-8",
        className,
      )}
    >
      <div className="space-y-3">
        {eyebrow ? (
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex items-center gap-3">{actions}</div> : null}
    </header>
  );
}
