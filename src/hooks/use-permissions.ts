"use client";

import { useMemo } from "react";

import { useSession } from "@/hooks/use-session";
import type { PermissionCheckOptions, PermissionKey } from "@/types/permissions";
import {
  canAccessByPermissionOptions,
  getPermissionsForRole,
  hasAllPermissions,
  hasAnyPermission,
  hasPermission,
} from "@/lib/permissions/access-control";

export function usePermissions() {
  const session = useSession();

  return useMemo(() => {
    const role = session.user?.role ?? null;
    const permissions = role ? getPermissionsForRole(role) : [];

    return {
      role,
      permissions,
      hasPermission: (permission: PermissionKey) =>
        role ? hasPermission(role, permission) : false,
      hasAnyPermission: (keys: PermissionKey[]) =>
        role ? hasAnyPermission(role, keys) : false,
      hasAllPermissions: (keys: PermissionKey[]) =>
        role ? hasAllPermissions(role, keys) : false,
      canAccess: (options: PermissionCheckOptions) =>
        role ? canAccessByPermissionOptions(role, options) : false,
    };
  }, [session.user?.role]);
}
