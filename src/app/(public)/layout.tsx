import { AppShell } from "@/components/layout/app-shell";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <AppShell>
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </AppShell>
  );
}
