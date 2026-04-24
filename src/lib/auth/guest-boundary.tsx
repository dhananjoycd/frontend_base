import { requireGuestSession } from "@/lib/auth/auth-guards";

interface GuestBoundaryProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export async function GuestBoundary({
  children,
  redirectTo,
}: Readonly<GuestBoundaryProps>): Promise<React.JSX.Element> {
  await requireGuestSession(redirectTo);

  return <>{children}</>;
}
