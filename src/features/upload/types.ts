import type { AssetMetadata, UploadTriggerPayload } from "@/types/upload";

export type UploadFeatureBoundary = "upload";

export interface UploadModuleState {
  assets: AssetMetadata[];
  isUploading: boolean;
}

export type UploadIntent = UploadTriggerPayload;
