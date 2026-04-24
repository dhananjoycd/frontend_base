import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface FormActionsProps {
  submitLabel: string;
  isSubmitting?: boolean;
  submitDisabled?: boolean;
  secondaryAction?: React.ReactNode;
  className?: string;
}

export function FormActions({
  submitLabel,
  isSubmitting = false,
  submitDisabled = false,
  secondaryAction,
  className,
}: Readonly<FormActionsProps>): React.JSX.Element {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-center", className)}>
      <Button
        type="submit"
        className="w-full sm:w-auto"
        disabled={isSubmitting || submitDisabled}
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {submitLabel}
      </Button>
      {secondaryAction ? (
        <div className="text-sm text-muted-foreground">{secondaryAction}</div>
      ) : null}
    </div>
  );
}
