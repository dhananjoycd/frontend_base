import type { SessionUser, UserRole } from "@/types/auth";
import type { PermissionCheckOptions, PermissionKey } from "@/types/permissions";
import { rolePermissionsMap } from "@/lib/permissions/roles";

export function getPermissionsForRole(role: UserRole): PermissionKey[] {
  return rolePermissionsMap[role] ?? [];
}

export function hasPermission(
  role: UserRole,
  permission: PermissionKey,
): boolean {
  return getPermissionsForRole(role).includes(permission);
}

export function hasAnyPermission(
  role: UserRole,
  permissions: PermissionKey[],
): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

export function hasAllPermissions(
  role: UserRole,
  permissions: PermissionKey[],
): boolean {
  return permissions.every((permission) => hasPermission(role, permission));
}

export function canAccessByPermissionOptions(
  role: UserRole,
  options: PermissionCheckOptions,
): boolean {
  if (options.role && options.role !== role) {
    return false;
  }

  if (!options.permissions || options.permissions.length === 0) {
    return true;
  }

  return options.requireAll
    ? hasAllPermissions(role, options.permissions)
    : hasAnyPermission(role, options.permissions);
}

export function canUserAccess(
  user: SessionUser | null,
  options: PermissionCheckOptions,
): boolean {
  if (!user) {
    return false;
  }

  return canAccessByPermissionOptions(user.role, options);
}
