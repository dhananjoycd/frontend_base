import { Activity, BarChart3, Layers3, Users } from "lucide-react";

import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatsCard } from "@/features/dashboard/components/stats-card";

const stats = [
  {
    title: "Workspaces",
    value: "12",
    description: "Starter-friendly summary cards can adapt to many app categories.",
    icon: Layers3,
    tone: "success",
  },
  {
    title: "Members",
    value: "84",
    description: "This layout stays neutral whether the future project is B2B or internal.",
    icon: Users,
    tone: "pending",
  },
  {
    title: "Signals",
    value: "28",
    description: "Analytics, tasks, bookings, or catalog metrics can slot into the same pattern.",
    icon: BarChart3,
    tone: "warning",
  },
] as const;

export function DashboardOverview(): React.JSX.Element {
  return (
    <section className="grid gap-6">
      <PageHeader
        eyebrow="Dashboard"
        title="Reusable dashboard workspace shell"
        description="A neutral dashboard page pattern with summary cards, state blocks, and modular content sections for future projects."
        actions={<Button variant="outline">New Action</Button>}
      />

      <div className="grid gap-4 xl:grid-cols-3">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <SectionHeader
              title="Activity and operations"
              description="Use this section structure for dashboards, admin panels, portals, or internal tooling."
            />
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              "Shared page headers and section headers are now ready for reuse.",
              "Feedback states can be swapped into any content region without changing page structure.",
              "Data and query integration can be connected later without redesigning the route shell.",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-border bg-background px-4 py-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                    <Activity className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-7 text-muted-foreground">{item}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <EmptyState
          title="No pending workspace alerts"
          description="This starter includes an empty-state pattern that can represent zero tasks, no bookings, no messages, or no records."
          action={<Button variant="outline">Review Setup</Button>}
        />
      </div>
    </section>
  );
}
