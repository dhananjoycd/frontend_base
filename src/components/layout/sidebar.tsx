import { navigationConfig } from "@/config/navigation";
import { Logo } from "@/components/shared/logo";
import { AppNavItem } from "@/components/layout/nav-item";

interface SidebarProps {
  currentPath: string;
}

export function Sidebar({ currentPath }: Readonly<SidebarProps>): React.JSX.Element {
  return (
    <aside className="hidden w-80 shrink-0 border-r border-border/80 bg-card/60 lg:flex">
      <div className="flex w-full flex-col gap-8 p-6">
        <Logo href="/dashboard" />
        <div className="space-y-3">
          <p className="px-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Workspace
          </p>
          <nav className="space-y-2">
            {navigationConfig.dashboard.map((item) => (
              <AppNavItem
                key={item.href}
                item={item}
                active={currentPath === item.href}
              />
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
