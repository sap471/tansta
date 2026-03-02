import type { Icon } from "@tabler/icons-react";
import type { LinkProps } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

type NavItem = {
  label: string;
  icon?: Icon | LucideIcon | string;
};

export type TNavLink = NavItem & {
  href: LinkProps["to"] | string;
  items?: never[];
};

export type TNavCollapsible = NavItem & {
  href?: string;
  items: TNavLink[];
};

export type TSidebarNavItem = TNavLink | TNavCollapsible;

export type TSidebarNavGroup = {
  label: string;
  items: TSidebarNavItem[];
};
