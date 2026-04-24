export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    session: () => [...queryKeys.auth.all, "session"] as const,
  },
  profile: {
    all: ["profile"] as const,
    detail: () => [...queryKeys.profile.all, "detail"] as const,
  },
  settings: {
    all: ["settings"] as const,
    detail: () => [...queryKeys.settings.all, "detail"] as const,
  },
  billing: {
    all: ["billing"] as const,
    plans: () => [...queryKeys.billing.all, "plans"] as const,
    status: () => [...queryKeys.billing.all, "status"] as const,
  },
  upload: {
    all: ["upload"] as const,
    assets: () => [...queryKeys.upload.all, "assets"] as const,
  },
  analytics: {
    all: ["analytics"] as const,
    overview: (params?: Record<string, unknown>) =>
      [...queryKeys.analytics.all, "overview", params ?? {}] as const,
  },
} as const;
