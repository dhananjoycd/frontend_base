import { GuestBoundary } from "@/lib/auth/guest-boundary";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return <GuestBoundary>{children}</GuestBoundary>;
}
