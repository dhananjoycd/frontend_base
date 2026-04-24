"use client";

import { usePathname } from "next/navigation";

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

interface DashboardFrameProps {
  children: React.ReactNode;
}

export function DashboardFrame({
  children,
}: Readonly<DashboardFrameProps>): React.JSX.Element {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar currentPath={pathname} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar currentPath={pathname} />
        <main className="flex-1 px-4 py-6 md:px-6 md:py-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
