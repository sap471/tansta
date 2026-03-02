import { IconLambda } from "@tabler/icons-react";
import type React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { nav } from "@/constants/sidebar";
import { SidebarNavCollapsible } from "./nav-collapsible";
import { SidebarNavLink } from "./nav-link";
import type { TNavCollapsible, TNavLink } from "./types";

export function DashboardSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenuItem className="flex items-center p-3 px-4 gap-2">
          <IconLambda className="size-6" />
          <span className="text-xl">Tansta</span>
        </SidebarMenuItem>
      </SidebarHeader>
      <SidebarContent>
        {nav.map((group, index) => (
          <SidebarGroup key={index}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  if (item.items && item.items.length > 0) {
                    return (
                      <SidebarNavCollapsible
                        key={item.label}
                        {...(item as TNavCollapsible)}
                      />
                    );
                  }

                  return (
                    <SidebarNavLink key={item.href} {...(item as TNavLink)} />
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
