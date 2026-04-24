import type {
  BackendSessionPayload,
  SessionUser,
  SessionResponse,
} from "@/types/auth";

export function createGuestSession(): SessionResponse {
  return {
    status: "guest",
    user: null,
  };
}

export function mapBackendSessionToSessionResponse(
  payload: BackendSessionPayload,
): SessionResponse {
  const user: SessionUser = {
    id: payload.user.id,
    fullName: payload.user.name?.trim() || payload.user.email,
    email: payload.user.email,
    role: payload.user.role ?? "USER",
    avatarUrl: payload.user.image ?? undefined,
    emailVerified: payload.user.emailVerified,
  };

  return {
    status: "authenticated",
    user,
    expiresAt: new Date(payload.session.expiresAt).toISOString(),
  };
}

export function isAuthenticatedSession(session: SessionResponse): boolean {
  return session.status === "authenticated" && session.user !== null;
}

export function isGuestSession(session: SessionResponse): boolean {
  return session.status === "guest" || session.user === null;
}
