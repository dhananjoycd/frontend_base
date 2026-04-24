export type AuthFeatureBoundary = "auth";

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  acceptTerms: boolean;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token?: string;
  password: string;
  confirmPassword: string;
}

export interface VerifyEmailRequest {
  token?: string;
  email: string;
}
