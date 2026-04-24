import { CreditCard } from "lucide-react";

import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PlanMetadata } from "@/types/billing";

interface BillingShellProps {
  plans?: PlanMetadata[];
}

export function BillingShell({
  plans = [],
}: Readonly<BillingShellProps>): React.JSX.Element {
  return (
    <section className="grid gap-6">
      <PageHeader
        eyebrow="Optional Module"
        title="Billing integration shell"
        description="A starter-friendly billing surface for future Stripe or custom provider flows."
        actions={<StatusBadge tone="pending" label="Optional" />}
      />

      {plans.length === 0 ? (
        <EmptyState
          title="No billing plans connected"
          description="Connect a billing provider later and reuse this shell for pricing, checkout, and subscription management."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.id}>
              <CardHeader className="space-y-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                  <CreditCard className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <CardTitle>{plan.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{plan.priceLabel}</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-7 text-muted-foreground">
                  {plan.description ??
                    "This optional module is ready for checkout and plan presentation."}
                </p>
                <Button variant="outline">Select plan</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
