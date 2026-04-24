import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils/cn";

interface LoadingBlockProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LoadingBlock({
  title = "Loading content",
  description = "This area is waiting for data, configuration, or deferred UI work.",
  className,
}: Readonly<LoadingBlockProps>): React.JSX.Element {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[2rem] border border-dashed border-border bg-card/60 p-8 text-center shadow-sm",
        className,
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      <div className="space-y-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
