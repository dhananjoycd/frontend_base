import type {
  BillingStatusResponse,
  CheckoutSessionTriggerPayload,
  PlanMetadata,
} from "@/types/billing";

export type BillingFeatureBoundary = "billing";

export interface BillingModuleState {
  plans: PlanMetadata[];
  status?: BillingStatusResponse;
}

export type BillingCheckoutIntent = CheckoutSessionTriggerPayload;
