import type { Route } from "next";

export interface NavItem {
  title: string;
  href: Route;
  description?: string;
  disabled?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: Route;
  current?: boolean;
}
