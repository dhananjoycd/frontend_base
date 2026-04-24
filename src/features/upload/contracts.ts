import type {
  AssetMetadata,
  UploadResultPayload,
  UploadTriggerPayload,
} from "@/types/upload";

export interface UploadContractBoundary {
  readonly module: "upload";
  readonly acceptedTypes?: string[];
}

export interface UploadIntegrationContract {
  createUploadIntent: (payload: UploadTriggerPayload) => Promise<UploadResultPayload>;
  listAssets: () => Promise<AssetMetadata[]>;
}
