import type { Route } from "next";
import { redirect } from "next/navigation";

import { routesConfig } from "@/config/routes";
import type { PermissionCheckOptions } from "@/types/permissions";
import type { SessionResponse } from "@/types/auth";
import { isAuthenticatedSession, isGuestSession } from "@/lib/auth/session";
import { getServerSessionContract } from "@/lib/auth/server-session";
import { canUserAccess } from "@/lib/permissions/access-control";

export function canAccessProtectedRoute(
  session: SessionResponse,
  options?: PermissionCheckOptions,
): boolean {
  if (!isAuthenticatedSession(session)) {
    return false;
  }

  if (!options) {
    return true;
  }

  return canUserAccess(session.user, options);
}

export function canAccessGuestRoute(session: SessionResponse): boolean {
  return isGuestSession(session);
}

export async function requireProtectedSession(
  options?: PermissionCheckOptions & { redirectTo?: string },
): Promise<SessionResponse> {
  const session = await getServerSessionContract();

  if (!isAuthenticatedSession(session)) {
    redirect(routesConfig.auth.login as Route);
  }

  if (options && !canUserAccess(session.user, options)) {
    redirect((options.redirectTo ?? routesConfig.system.unauthorized) as Route);
  }

  return session;
}

export async function requireGuestSession(redirectTo?: string): Promise<SessionResponse> {
  const session = await getServerSessionContract();

  if (!canAccessGuestRoute(session)) {
    redirect((redirectTo ?? routesConfig.dashboard.dashboard) as Route);
  }

  return session;
}
