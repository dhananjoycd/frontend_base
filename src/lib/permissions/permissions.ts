import type { PermissionKey } from "@/types/permissions";

export const permissionKeys = {
  dashboardView: "dashboard:view",
  profileView: "profile:view",
  profileUpdate: "profile:update",
  settingsView: "settings:view",
  settingsUpdate: "settings:update",
  billingView: "billing:view",
  billingUpdate: "billing:update",
  uploadCreate: "upload:create",
  analyticsView: "analytics:view",
} as const satisfies Record<string, PermissionKey>;
