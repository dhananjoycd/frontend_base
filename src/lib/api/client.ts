import { env } from "@/config/env";
import { safeFetcher } from "@/lib/api/fetcher";
import { buildQueryString } from "@/lib/api/query-string";

interface ApiClientOptions {
  baseUrl?: string;
  headers?: HeadersInit;
}

class ApiClient {
  constructor(private readonly options: ApiClientOptions = {}) {}

  get<T>(
    path: string,
    query?: Record<string, string | number | boolean | undefined | null>,
  ): Promise<T> {
    const finalPath = `${path}${buildQueryString(query ?? {})}`;

    return safeFetcher<T>(finalPath, {
      method: "GET",
      headers: this.options.headers,
      baseUrl: this.options.baseUrl,
    });
  }

  post<TResponse, TPayload = unknown>(
    path: string,
    payload?: TPayload,
  ): Promise<TResponse> {
    return safeFetcher<TResponse>(path, {
      method: "POST",
      body: payload ? JSON.stringify(payload) : undefined,
      headers: this.options.headers,
      baseUrl: this.options.baseUrl,
    });
  }

  patch<TResponse, TPayload = unknown>(
    path: string,
    payload?: TPayload,
  ): Promise<TResponse> {
    return safeFetcher<TResponse>(path, {
      method: "PATCH",
      body: payload ? JSON.stringify(payload) : undefined,
      headers: this.options.headers,
      baseUrl: this.options.baseUrl,
    });
  }

  delete<TResponse>(path: string): Promise<TResponse> {
    return safeFetcher<TResponse>(path, {
      method: "DELETE",
      headers: this.options.headers,
      baseUrl: this.options.baseUrl,
    });
  }
}

export const apiClient = new ApiClient();
export const authApiClient = new ApiClient({
  baseUrl: env.NEXT_PUBLIC_AUTH_BASE_URL,
});
export { ApiClient };
