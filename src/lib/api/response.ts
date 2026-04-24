import type { ApiSuccess, PaginatedResponse } from "@/types/api";

export function unwrapApiSuccess<T>(response: ApiSuccess<T>): T {
  return response.data;
}

export function createSuccessResponse<T>(
  data: T,
  message?: string,
): ApiSuccess<T> {
  return {
    success: true,
    data,
    message,
  };
}

export function createPaginatedResponse<T>(
  items: T[],
  meta: PaginatedResponse<T>["meta"],
): PaginatedResponse<T> {
  return {
    items,
    meta,
  };
}
