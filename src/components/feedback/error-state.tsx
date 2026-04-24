import { AlertTriangle } from "lucide-react";

import { RetryAction } from "@/components/feedback/retry-action";
import { cn } from "@/lib/utils/cn";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  description = "This state is intentionally generic so projects can adapt it to different error conditions.",
  onRetry,
  className,
}: Readonly<ErrorStateProps>): React.JSX.Element {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[2rem] border border-border bg-card/80 p-8 text-center shadow-sm",
        className,
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="h-6 w-6" />
      </span>
      <div className="space-y-2">
        <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
      {onRetry ? <RetryAction onRetry={onRetry} /> : null}
    </div>
  );
}
