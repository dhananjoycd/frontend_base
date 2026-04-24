"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Loader2, LogOut } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { navigationConfig } from "@/config/navigation";
import { useSession } from "@/hooks/use-session";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { queryKeys } from "@/lib/query/query-keys";
import { authService } from "@/services/auth.service";

export function UserMenu(): React.JSX.Element {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const session = useSession();
  const initials = session.user?.fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSignOut = async (): Promise<void> => {
    setIsSigningOut(true);

    try {
      await authService.logout();
      await queryClient.invalidateQueries({
        queryKey: queryKeys.auth.session(),
      });
      await session.refetchSession();
      router.push("/login");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-3 rounded-full border border-border bg-card px-3 py-2 text-sm shadow-sm transition-colors hover:bg-secondary">
        <Avatar className="h-9 w-9">
          <AvatarFallback>{initials || "DU"}</AvatarFallback>
        </Avatar>
        <span className="hidden text-left sm:flex sm:flex-col">
          <span className="font-medium text-foreground">
            {session.user?.fullName ?? "Guest"}
          </span>
          <span className="text-xs capitalize text-muted-foreground">
            {session.user?.role ?? "guest"} access
          </span>
        </span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
          <div className="flex flex-col">
            <span>{session.user?.fullName ?? "Guest"}</span>
            <span className="text-xs font-normal text-muted-foreground">
              {session.user?.email ?? "guest@example.com"}
            </span>
            <div className="mt-2">
              <StatusBadge tone={session.isAuthenticated ? "success" : "pending"} label={session.status} />
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {navigationConfig.userMenu.map((item) => (
          <DropdownMenuItem key={item.href} asChild>
            <Link href={item.href}>{item.title}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-sm text-muted-foreground">Theme</span>
          <ThemeToggle />
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={(event) => {
            event.preventDefault();
            void handleSignOut();
          }}
          disabled={!session.isAuthenticated || isSigningOut}
        >
          {isSigningOut ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
          <span>Sign out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
