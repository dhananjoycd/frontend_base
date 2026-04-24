import type { RolePermissionsMap } from "@/types/permissions";
import { permissionKeys } from "@/lib/permissions/permissions";

export const rolePermissionsMap: RolePermissionsMap = {
  SUPER_ADMIN: Object.values(permissionKeys),
  ADMIN: [
    permissionKeys.dashboardView,
    permissionKeys.profileView,
    permissionKeys.profileUpdate,
    permissionKeys.settingsView,
    permissionKeys.settingsUpdate,
    permissionKeys.billingView,
    permissionKeys.billingUpdate,
    permissionKeys.uploadCreate,
    permissionKeys.analyticsView,
  ],
  USER: [
    permissionKeys.dashboardView,
    permissionKeys.profileView,
    permissionKeys.profileUpdate,
    permissionKeys.settingsView,
    permissionKeys.settingsUpdate,
  ],
};
