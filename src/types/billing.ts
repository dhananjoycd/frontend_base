export type BillingInterval = "monthly" | "yearly" | "one_time";

export type BillingStatus = "inactive" | "trialing" | "active" | "past_due" | "canceled";

export interface PlanMetadata {
  id: string;
  name: string;
  description?: string;
  priceLabel: string;
  interval: BillingInterval;
  featured?: boolean;
  features?: string[];
}

export interface CheckoutSessionTriggerPayload {
  planId: string;
  returnUrl?: string;
  cancelUrl?: string;
}

export interface CheckoutSessionTriggerResponse {
  checkoutUrl: string;
  sessionId: string;
  provider?: "stripe" | "custom";
}

export interface BillingStatusResponse {
  status: BillingStatus;
  currentPlan?: PlanMetadata;
  renewalDate?: string;
}
