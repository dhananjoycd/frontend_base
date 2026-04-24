export const routesConfig = {
  public: {
    home: "/",
    about: "/about",
  },
  auth: {
    login: "/login",
    register: "/register",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
    verifyEmail: "/verify-email",
  },
  dashboard: {
    dashboard: "/dashboard",
    profile: "/profile",
    settings: "/settings",
  },
  system: {
    unauthorized: "/unauthorized",
  },
} as const;
