import type { PermissionCheckOptions } from "@/types/permissions";
import { requireProtectedSession } from "@/lib/auth/auth-guards";

interface ProtectedBoundaryProps {
  children: React.ReactNode;
  options?: PermissionCheckOptions & { redirectTo?: string };
}

export async function ProtectedBoundary({
  children,
  options,
}: Readonly<ProtectedBoundaryProps>): Promise<React.JSX.Element> {
  await requireProtectedSession(options);

  return <>{children}</>;
}
