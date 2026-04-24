import { AlertTriangle, CheckCircle2, Clock3, Info } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const statusMap = {
  neutral: {
    label: "Neutral",
    icon: Info,
    variant: "outline",
  },
  success: {
    label: "Success",
    icon: CheckCircle2,
    variant: "success",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    variant: "warning",
  },
  pending: {
    label: "Pending",
    icon: Clock3,
    variant: "secondary",
  },
  destructive: {
    label: "Destructive",
    icon: AlertTriangle,
    variant: "destructive",
  },
} as const;

export type StatusTone = keyof typeof statusMap;

interface StatusBadgeProps {
  tone?: StatusTone;
  label?: string;
}

export function StatusBadge({
  tone = "neutral",
  label,
}: Readonly<StatusBadgeProps>): React.JSX.Element {
  const status = statusMap[tone];
  const Icon = status.icon;

  return (
    <Badge variant={status.variant} className="gap-1.5">
      <Icon className="h-3.5 w-3.5" />
      {label ?? status.label}
    </Badge>
  );
}
