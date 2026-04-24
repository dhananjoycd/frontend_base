import type { PaginationMeta, RequestListParams } from "@/types/api";

export function createPaginationMeta(
  page = 1,
  pageSize = 10,
  totalItems = 0,
): PaginationMeta {
  return {
    page,
    pageSize,
    totalItems,
    totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
  };
}

export function getPaginationParams(params?: RequestListParams): Required<
  Pick<RequestListParams, "page" | "pageSize">
> {
  return {
    page: params?.page ?? 1,
    pageSize: params?.pageSize ?? 10,
  };
}
