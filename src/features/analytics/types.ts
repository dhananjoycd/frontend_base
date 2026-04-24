import type { AnalyticsOverviewMetric } from "@/features/analytics/contracts";

export type AnalyticsFeatureBoundary = "analytics";

export interface AnalyticsModuleState {
  metrics: AnalyticsOverviewMetric[];
}
