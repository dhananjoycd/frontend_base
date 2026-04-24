import type { ApiSuccess } from "@/types/api";
import { rejectMissingBackendEndpoint } from "@/services/backend-placeholder";

export interface SettingsRecord {
  locale: string;
  timezone: string;
  emailNotifications: boolean;
}

export const settingsService = {
  getSettings(): Promise<ApiSuccess<SettingsRecord>> {
    return rejectMissingBackendEndpoint(
      "Settings endpoints are not implemented on the backend starter yet.",
    );
  },
  updateSettings(
    payload: Partial<SettingsRecord>,
  ): Promise<ApiSuccess<SettingsRecord>> {
    void payload;

    return rejectMissingBackendEndpoint(
      "Settings update is not implemented on the backend starter yet.",
    );
  },
};
