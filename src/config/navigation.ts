import type { BreadcrumbItem, NavItem } from "@/types/navigation";

import { routesConfig } from "@/config/routes";

export const navigationConfig: {
  public: NavItem[];
  dashboard: NavItem[];
  userMenu: NavItem[];
} = {
  public: [
    {
      title: "Home",
      href: routesConfig.public.home,
    },
    {
      title: "About",
      href: routesConfig.public.about,
    },
  ],
  dashboard: [
    {
      title: "Dashboard",
      href: routesConfig.dashboard.dashboard,
      description: "Overview, activity, and workspace entry points.",
    },
    {
      title: "Profile",
      href: routesConfig.dashboard.profile,
      description: "Personal account and identity settings.",
    },
    {
      title: "Settings",
      href: routesConfig.dashboard.settings,
      description: "Workspace preferences and configuration zones.",
    },
  ],
  userMenu: [
    {
      title: "Profile",
      href: routesConfig.dashboard.profile,
    },
    {
      title: "Settings",
      href: routesConfig.dashboard.settings,
    },
  ],
};

export const breadcrumbConfig: Record<string, BreadcrumbItem[]> = {
  [routesConfig.dashboard.dashboard]: [
    {
      label: "Dashboard",
      href: routesConfig.dashboard.dashboard,
      current: true,
    },
  ],
  [routesConfig.dashboard.profile]: [
    {
      label: "Dashboard",
      href: routesConfig.dashboard.dashboard,
    },
    {
      label: "Profile",
      href: routesConfig.dashboard.profile,
      current: true,
    },
  ],
  [routesConfig.dashboard.settings]: [
    {
      label: "Dashboard",
      href: routesConfig.dashboard.dashboard,
    },
    {
      label: "Settings",
      href: routesConfig.dashboard.settings,
      current: true,
    },
  ],
};
