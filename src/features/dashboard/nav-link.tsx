import { Link } from "@tanstack/react-router";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import type { TNavLink } from "./types";

export function SidebarNavLink({ href, label, icon: Icon }: TNavLink) {
  return (
    <SidebarMenuItem>
      <Link to={href} activeOptions={{ exact: true }}>
        {({ isActive }) => (
          <SidebarMenuButton tooltip={label} isActive={isActive}>
            {Icon && <Icon />}
            <span>{label}</span>
          </SidebarMenuButton>
        )}
      </Link>
    </SidebarMenuItem>
  );
}
