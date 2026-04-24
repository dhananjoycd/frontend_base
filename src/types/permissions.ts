import type { UserRole } from "@/types/auth";

export type PermissionKey =
  | "dashboard:view"
  | "profile:view"
  | "profile:update"
  | "settings:view"
  | "settings:update"
  | "billing:view"
  | "billing:update"
  | "upload:create"
  | "analytics:view";

export interface PermissionCheckOptions {
  permissions?: PermissionKey[];
  requireAll?: boolean;
  role?: UserRole;
}

export type RolePermissionsMap = Record<UserRole, PermissionKey[]>;
