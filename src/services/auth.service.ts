import { authApiClient, apiClient } from "@/lib/api/client";
import type { ApiSuccess } from "@/types/api";
import type {
  BackendSessionPayload,
  LogoutResponse,
  SessionResponse,
} from "@/types/auth";
import type {
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
} from "@/features/auth/types";
import { createGuestSession, mapBackendSessionToSessionResponse } from "@/lib/auth/session";

export interface AuthServiceResponse {
  accepted: boolean;
  nextStep?: string;
  message?: string;
}

function getAppOrigin(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

export const authService = {
  login(payload: LoginRequest): Promise<ApiSuccess<AuthServiceResponse>> {
    return authApiClient
      .post<
        {
          redirect: boolean;
          token: string;
        },
        {
          email: string;
          password: string;
          callbackURL?: string;
          rememberMe?: boolean;
        }
      >("sign-in/email", {
        email: payload.email,
        password: payload.password,
        callbackURL: `${getAppOrigin()}/dashboard`,
        rememberMe: payload.rememberMe,
      })
      .then(() => ({
        success: true,
        data: {
          accepted: true,
          nextStep: "session",
          message: "Sign-in completed successfully.",
        },
      }));
  },
  register(payload: RegisterRequest): Promise<ApiSuccess<AuthServiceResponse>> {
    return authApiClient
      .post<
        {
          token: string | null;
        },
        {
          name: string;
          email: string;
          password: string;
          callbackURL?: string;
        }
      >("sign-up/email", {
        name: payload.fullName,
        email: payload.email,
        password: payload.password,
        callbackURL: `${getAppOrigin()}/verify-email`,
      })
      .then(() => ({
        success: true,
        data: {
          accepted: true,
          nextStep: "verify-email",
          message: "Account created. Verify the email address before signing in.",
        },
      }));
  },
  forgotPassword(
    payload: ForgotPasswordRequest,
  ): Promise<ApiSuccess<AuthServiceResponse>> {
    return authApiClient
      .post<
        {
          status: boolean;
          message: string;
        },
        {
          email: string;
          redirectTo: string;
        }
      >("request-password-reset", {
        email: payload.email,
        redirectTo: `${getAppOrigin()}/reset-password`,
      })
      .then((response) => ({
        success: true,
        data: {
          accepted: response.status,
          nextStep: "email",
          message: response.message,
        },
      }));
  },
  resetPassword(
    payload: ResetPasswordRequest,
  ): Promise<ApiSuccess<AuthServiceResponse>> {
    return authApiClient
      .post<
        {
          status: boolean;
        },
        {
          newPassword: string;
          token?: string;
        }
      >("reset-password", {
        newPassword: payload.password,
        token: payload.token,
      })
      .then((response) => ({
        success: true,
        data: {
          accepted: response.status,
          nextStep: "login",
          message: "Password updated successfully.",
        },
      }));
  },
  verifyEmail(
    payload: VerifyEmailRequest,
  ): Promise<ApiSuccess<AuthServiceResponse>> {
    if (payload.token) {
      return authApiClient
        .get<{
          status: boolean;
        }>("verify-email", {
          token: payload.token,
          callbackURL: `${getAppOrigin()}/verify-email?status=success`,
        })
        .then((response) => ({
          success: true,
          data: {
            accepted: response.status,
            nextStep: "login",
            message: "Email verified successfully.",
          },
        }));
    }

    return authApiClient
      .post<
        {
          status: boolean;
        },
        {
          email: string;
          callbackURL: string;
        }
      >("send-verification-email", {
        email: payload.email,
        callbackURL: `${getAppOrigin()}/verify-email?status=success`,
      })
      .then((response) => ({
        success: true,
        data: {
          accepted: response.status,
          nextStep: "email",
          message: "Verification email sent.",
        },
      }));
  },
  logout(): Promise<LogoutResponse> {
    return authApiClient.post<{ success: boolean }>("sign-out").then(() => ({
      success: true,
      redirectTo: "/login",
    }));
  },
  async getSession(): Promise<SessionResponse> {
    try {
      const response = await apiClient.get<ApiSuccess<BackendSessionPayload>>("session/me");

      return mapBackendSessionToSessionResponse(response.data);
    } catch {
      return createGuestSession();
    }
  },
};
