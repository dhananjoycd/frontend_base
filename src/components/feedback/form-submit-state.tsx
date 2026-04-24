import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils/cn";

interface FormSubmitStateProps {
  isSubmitting?: boolean;
  message?: string;
  className?: string;
}

export function FormSubmitState({
  isSubmitting = false,
  message = "Submitting your changes…",
  className,
}: Readonly<FormSubmitStateProps>): React.JSX.Element | null {
  if (!isSubmitting) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-2xl border border-border bg-secondary/60 px-4 py-3 text-sm text-muted-foreground",
        className,
      )}
    >
      <Loader2 className="h-4 w-4 animate-spin" />
      <span>{message}</span>
    </div>
  );
}
