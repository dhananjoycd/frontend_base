import type { ApiSuccess } from "@/types/api";
import { rejectMissingBackendEndpoint } from "@/services/backend-placeholder";

export interface BillingPlanRecord {
  id: string;
  name: string;
  priceLabel: string;
  interval: "monthly" | "yearly";
}

export interface BillingStatusRecord {
  status: "inactive" | "active" | "trialing" | "past_due";
  currentPlan?: string;
}

export const billingService = {
  getPlans(): Promise<ApiSuccess<BillingPlanRecord[]>> {
    return rejectMissingBackendEndpoint(
      "Billing endpoints are not implemented on the backend starter yet.",
    );
  },
  getStatus(): Promise<ApiSuccess<BillingStatusRecord>> {
    return rejectMissingBackendEndpoint(
      "Billing status is not implemented on the backend starter yet.",
    );
  },
};
