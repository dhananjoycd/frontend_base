import type {
  BillingStatusResponse,
  CheckoutSessionTriggerPayload,
  CheckoutSessionTriggerResponse,
  PlanMetadata,
} from "@/types/billing";

export interface BillingContractBoundary {
  readonly module: "billing";
  readonly plans: PlanMetadata[];
}

export interface BillingIntegrationContract {
  getPlans: () => Promise<PlanMetadata[]>;
  getStatus: () => Promise<BillingStatusResponse>;
  createCheckoutSession: (
    payload: CheckoutSessionTriggerPayload,
  ) => Promise<CheckoutSessionTriggerResponse>;
}
