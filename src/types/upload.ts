export interface AssetMetadata {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  size?: number;
  width?: number;
  height?: number;
  createdAt?: string;
}

export interface UploadTriggerPayload {
  fileName: string;
  mimeType: string;
  size?: number;
  folder?: string;
}

export interface UploadResultPayload {
  asset: AssetMetadata;
  uploadUrl?: string;
  provider?: "cloudinary" | "custom";
}
