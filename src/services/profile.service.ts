import type { ApiSuccess } from "@/types/api";
import { rejectMissingBackendEndpoint } from "@/services/backend-placeholder";

export interface ProfileRecord {
  id: string;
  fullName: string;
  email: string;
}

export const profileService = {
  getProfile(): Promise<ApiSuccess<ProfileRecord>> {
    return rejectMissingBackendEndpoint(
      "Profile endpoints are not implemented on the backend starter yet.",
    );
  },
  updateProfile(
    payload: Partial<ProfileRecord>,
  ): Promise<ApiSuccess<ProfileRecord>> {
    void payload;

    return rejectMissingBackendEndpoint(
      "Profile update is not implemented on the backend starter yet.",
    );
  },
};
