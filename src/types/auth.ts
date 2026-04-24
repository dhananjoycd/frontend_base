export type AuthStatus = "loading" | "authenticated" | "guest";

export type UserRole = "USER" | "ADMIN" | "SUPER_ADMIN";

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  emailVerified?: boolean;
}

export interface SessionResponse {
  status: AuthStatus;
  user: SessionUser | null;
  expiresAt?: string;
}

export interface LogoutResponse {
  success: boolean;
  redirectTo?: string;
}

export interface BackendSessionUser {
  id: string;
  name?: string | null;
  email: string;
  image?: string | null;
  role?: UserRole | null;
  emailVerified?: boolean;
}

export interface BackendSessionPayload {
  session: {
    id: string;
    expiresAt: string | Date;
  };
  user: BackendSessionUser;
}
