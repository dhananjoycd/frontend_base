export interface AnalyticsContractBoundary {
  readonly module: "analytics";
  readonly source?: "first_party" | "third_party" | "custom";
}

export interface AnalyticsOverviewMetric {
  id: string;
  label: string;
  value: string;
  trend?: string;
}

export interface AnalyticsIntegrationContract {
  getOverview: (
    filters?: Record<string, string | number | boolean | undefined>,
  ) => Promise<AnalyticsOverviewMetric[]>;
}
