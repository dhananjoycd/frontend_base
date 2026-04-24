import type { ApiSuccess } from "@/types/api";
import { rejectMissingBackendEndpoint } from "@/services/backend-placeholder";

export interface AnalyticsOverviewRecord {
  totalUsers: number;
  totalRevenue: number;
  conversionRate: number;
}

export const analyticsService = {
  getOverview(
    query?: Record<string, string | number | boolean | undefined>,
  ): Promise<ApiSuccess<AnalyticsOverviewRecord>> {
    void query;

    return rejectMissingBackendEndpoint(
      "Analytics endpoints are not implemented on the backend starter yet.",
    );
  },
};
