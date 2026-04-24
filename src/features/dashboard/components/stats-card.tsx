import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";

interface StatsCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  tone?: StatusTone;
}

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  tone = "neutral",
}: Readonly<StatsCardProps>): React.JSX.Element {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{title}</p>
          <CardTitle className="text-3xl">{value}</CardTitle>
        </div>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
          <Icon className="h-5 w-5" />
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        <StatusBadge tone={tone} />
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
