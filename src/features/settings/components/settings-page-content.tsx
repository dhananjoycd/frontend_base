import { BellRing, Globe2, SlidersHorizontal } from "lucide-react";

import { ConfirmDialog } from "@/components/feedback/confirm-dialog";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeader } from "@/components/shared/section-header";
import { PermissionGate } from "@/components/shared/permission-gate";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const sections = [
  {
    title: "Preferences",
    description: "Locale, appearance, and baseline personalization patterns.",
    icon: SlidersHorizontal,
  },
  {
    title: "Notifications",
    description: "Project-specific alert controls can be introduced here later.",
    icon: BellRing,
  },
  {
    title: "Regional settings",
    description: "Timezone and localization can reuse the same section contract.",
    icon: Globe2,
  },
] as const;

export function SettingsPageContent(): React.JSX.Element {
  return (
    <section className="grid gap-6">
      <PageHeader
        eyebrow="Settings"
        title="Reusable settings route boundary"
        description="A starter-friendly settings structure with sections, action areas, and permission-aware UI composition."
        actions={
          <ConfirmDialog
            trigger={<Button variant="outline">Reset defaults</Button>}
            title="Reset starter preferences?"
            description="This confirm-dialog pattern is reusable for destructive or cautionary actions."
          />
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <Card key={section.title}>
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                  <Icon className="h-5 w-5" />
                </div>
                <SectionHeader title={section.title} description={section.description} />
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-muted-foreground">
                  Settings modules can evolve by section without turning the whole page
                  into a custom one-off surface.
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <PermissionGate
        permissions={["settings:update"]}
        fallback={
          <EmptyState
            title="Editing is currently unavailable"
            description="Permission-aware UI fallbacks can be displayed without routing users away from the page."
          />
        }
      >
        <Card>
          <CardHeader>
            <SectionHeader
              title="Editable configuration zone"
              description="This area is reserved for future settings forms and guarded actions."
            />
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground">
              The page already supports permission-gated content through shared helper
              logic and reusable feedback blocks.
            </p>
          </CardContent>
        </Card>
      </PermissionGate>
    </section>
  );
}
