import { Mail, ShieldCheck, UserRound } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { SectionHeader } from "@/components/shared/section-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const sections = [
  {
    title: "Identity",
    description: "Name, profile media, and display-facing account information.",
    icon: UserRound,
  },
  {
    title: "Contact",
    description: "Email and outbound communication preferences can live here later.",
    icon: Mail,
  },
  {
    title: "Security posture",
    description: "Password, devices, and session controls can extend this section.",
    icon: ShieldCheck,
  },
] as const;

export function ProfilePageContent(): React.JSX.Element {
  return (
    <section className="grid gap-6">
      <PageHeader
        eyebrow="Profile"
        title="Reusable profile page surface"
        description="A neutral profile route structure for identity, preferences, and account-facing information."
        actions={<StatusBadge tone="success" label="Session Aware" />}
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
                  Projects can swap in forms, async states, or read-only summaries here
                  without changing the page contract.
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
