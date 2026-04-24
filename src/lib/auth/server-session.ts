import { headers } from "next/headers";

import { env } from "@/config/env";
import { safeFetcher } from "@/lib/api/fetcher";
import { normalizeError } from "@/lib/api/errors";
import { createGuestSession, mapBackendSessionToSessionResponse } from "@/lib/auth/session";
import type { ApiSuccess, NormalizedError } from "@/types/api";
import type { BackendSessionPayload, SessionResponse } from "@/types/auth";

export async function getServerSessionContract(): Promise<SessionResponse> {
  const requestHeaders = await headers();
  const cookieHeader = requestHeaders.get("cookie");

  if (!cookieHeader) {
    return createGuestSession();
  }

  try {
    const response = await safeFetcher<ApiSuccess<BackendSessionPayload>>("session/me", {
      method: "GET",
      baseUrl: env.NEXT_PUBLIC_API_BASE_URL,
      cache: "no-store",
      headers: {
        cookie: cookieHeader,
      },
    });

    return mapBackendSessionToSessionResponse(response.data);
  } catch (error) {
    const normalized = normalizeError(error) as NormalizedError;

    if (normalized.status === 401) {
      return createGuestSession();
    }

    return createGuestSession();
  }
}
