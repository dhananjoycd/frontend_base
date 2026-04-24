export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  code?: string;
  status?: number;
  details?: Record<string, string[]>;
  errorSources?: ApiErrorSource[];
  meta?: {
    code?: string;
    requestId?: string | null;
  };
}

export interface ApiErrorSource {
  path: string;
  message: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: PaginationMeta;
}

export interface ValidationErrorResponse {
  message: string;
  errors: Record<string, string[]>;
  code?: string;
  status?: number;
}

export interface NormalizedError {
  message: string;
  code?: string;
  status?: number;
  fieldErrors?: Record<string, string[]>;
  requestId?: string | null;
  cause?: unknown;
}

export interface RequestListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}
