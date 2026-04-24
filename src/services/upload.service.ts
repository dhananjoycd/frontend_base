import { safeFetcher } from "@/lib/api/fetcher";
import type { ApiSuccess } from "@/types/api";
import { rejectMissingBackendEndpoint } from "@/services/backend-placeholder";

export interface UploadIntentRecord {
  uploadUrl: string;
  assetId: string;
}

export interface UploadedAssetRecord {
  id: string;
  name: string;
  url: string;
  mimeType: string;
}

export interface UploadedImageRecord {
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
}

export const uploadService = {
  uploadImage(file: File): Promise<ApiSuccess<UploadedImageRecord>> {
    const formData = new FormData();

    formData.append("file", file);

    return safeFetcher<ApiSuccess<UploadedImageRecord>>("uploads/image", {
      method: "POST",
      body: formData,
    });
  },
  createUploadIntent(
    payload: Record<string, unknown>,
  ): Promise<ApiSuccess<UploadIntentRecord>> {
    void payload;

    return rejectMissingBackendEndpoint(
      "Upload intent endpoints are not implemented on the backend starter yet.",
    );
  },
  listAssets(): Promise<ApiSuccess<UploadedAssetRecord[]>> {
    return rejectMissingBackendEndpoint(
      "Asset listing is not implemented on the backend starter yet.",
    );
  },
};
