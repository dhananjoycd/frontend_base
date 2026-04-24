import { ActivitySquare } from "lucide-react";

import { ChartEmpty } from "@/components/charts/chart-empty";
import { ChartShell } from "@/components/charts/chart-shell";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AnalyticsOverviewMetric } from "@/features/analytics/contracts";

interface AnalyticsWidgetShellProps {
  metrics?: AnalyticsOverviewMetric[];
}

export function AnalyticsWidgetShell({
  metrics = [],
}: Readonly<AnalyticsWidgetShellProps>): React.JSX.Element {
  return (
    <section className="grid gap-6">
      <PageHeader
        eyebrow="Optional Module"
        title="Analytics widget shell"
        description="A reusable analytics surface for future KPIs, charts, and reporting widgets."
        actions={<StatusBadge tone="pending" label="Optional" />}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric.id}>
            <CardHeader className="space-y-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                <ActivitySquare className="h-5 w-5" />
              </span>
              <CardTitle>{metric.label}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-display text-3xl font-semibold tracking-tight">{metric.value}</p>
              <p className="text-sm text-muted-foreground">{metric.trend ?? "No trend connected yet."}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <ChartShell
        title="Visualization area"
        description="Recharts or another charting layer can be connected later without changing the surrounding page contract."
      >
        <ChartEmpty />
      </ChartShell>
    </section>
  );
}
