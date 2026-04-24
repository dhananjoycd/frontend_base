"use client";

import { usePermissions } from "@/hooks/use-permissions";
import type { PermissionCheckOptions } from "@/types/permissions";

interface PermissionGateProps extends PermissionCheckOptions {
  allowed?: boolean;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function PermissionGate({
  allowed,
  permissions,
  requireAll = false,
  role,
  children,
  fallback = null,
}: Readonly<PermissionGateProps>): React.JSX.Element | null {
  const permissionHelpers = usePermissions();

  const isAllowed =
    allowed ??
    permissionHelpers.canAccess({
      permissions,
      requireAll,
      role,
    });

  if (!isAllowed) {
    return fallback as React.JSX.Element | null;
  }

  return <>{children}</>;
}
