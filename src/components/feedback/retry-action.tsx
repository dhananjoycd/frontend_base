import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface RetryActionProps {
  onRetry?: () => void;
  label?: string;
}

export function RetryAction({
  onRetry,
  label = "Try again",
}: Readonly<RetryActionProps>): React.JSX.Element {
  return (
    <Button type="button" variant="outline" onClick={onRetry}>
      <RotateCcw className="h-4 w-4" />
      {label}
    </Button>
  );
}
