"use client";

import { useQuery } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import { createGuestSession, isAuthenticatedSession, isGuestSession } from "@/lib/auth/session";
import { queryKeys } from "@/lib/query/query-keys";
import type { SessionResponse } from "@/types/auth";

export interface UseSessionResult extends SessionResponse {
  isAuthenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
  refetchSession: () => Promise<unknown>;
}

export function useSession(): UseSessionResult {
  const query = useQuery({
    queryKey: queryKeys.auth.session(),
    queryFn: () => authService.getSession(),
    placeholderData: createGuestSession,
    staleTime: 0,
    refetchOnMount: true,
  });

  const session = query.data ?? createGuestSession();

  return {
    ...session,
    isAuthenticated: isAuthenticatedSession(session),
    isGuest: isGuestSession(session),
    isLoading: query.isLoading,
    refetchSession: query.refetch,
  };
}
