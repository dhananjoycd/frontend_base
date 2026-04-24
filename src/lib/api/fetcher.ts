import { env } from "@/config/env";
import { createHttpError, normalizeError } from "@/lib/api/errors";

interface FetcherOptions extends RequestInit {
  query?: Record<string, string | number | boolean | undefined | null>;
  baseUrl?: string;
}

export async function fetcher<T>(
  path: string,
  options: FetcherOptions = {},
): Promise<T> {
  const { query, baseUrl = env.NEXT_PUBLIC_API_BASE_URL, headers, ...init } = options;

  const url = new URL(path, baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") {
        return;
      }

      url.searchParams.set(key, String(value));
    });
  }

  const hasFormDataBody = init.body instanceof FormData;

  const response = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      ...(hasFormDataBody ? {} : { "Content-Type": "application/json" }),
      ...(headers ?? {}),
    },
  });

  const contentType = response.headers.get("content-type");
  const isJson = contentType?.includes("application/json");
  const body = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    throw createHttpError(response.status, body);
  }

  return body as T;
}

export async function safeFetcher<T>(
  path: string,
  options?: FetcherOptions,
): Promise<T> {
  try {
    return await fetcher<T>(path, options);
  } catch (error) {
    throw normalizeError(error);
  }
}
