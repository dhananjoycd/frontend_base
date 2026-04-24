import { AlertCircle } from "lucide-react";

import { cn } from "@/lib/utils/cn";

interface FormMessageProps {
  message?: string;
  className?: string;
}

export function FormMessage({
  message,
  className,
}: Readonly<FormMessageProps>): React.JSX.Element | null {
  if (!message) {
    return null;
  }

  return (
    <p className={cn("flex items-start gap-2 text-sm text-destructive", className)}>
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{message}</span>
    </p>
  );
}
