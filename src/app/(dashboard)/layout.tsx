import { DashboardFrame } from "@/components/layout/dashboard-frame";
import { ProtectedBoundary } from "@/lib/auth/protected-boundary";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <ProtectedBoundary>
      <DashboardFrame>{children}</DashboardFrame>
    </ProtectedBoundary>
  );
}
