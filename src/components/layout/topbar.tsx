import { BreadcrumbNav } from "@/components/shared/breadcrumb-nav";
import { SearchInput } from "@/components/shared/search-input";
import { MobileNav } from "@/components/layout/mobile-nav";
import { UserMenu } from "@/components/layout/user-menu";

interface TopbarProps {
  currentPath: string;
}

export function Topbar({ currentPath }: Readonly<TopbarProps>): React.JSX.Element {
  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="relative flex min-h-20 items-center justify-between gap-4 px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <MobileNav currentPath={currentPath} />
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Dashboard
            </p>
            <BreadcrumbNav />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <SearchInput placeholder="Search surfaces, routes, and modules" />
          </div>
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
