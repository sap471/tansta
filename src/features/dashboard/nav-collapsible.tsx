import { IconChevronRight } from "@tabler/icons-react";
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import type { TNavCollapsible } from "./types";

export function SidebarNavCollapsible({
  label,
  icon: Icon,
  items,
}: TNavCollapsible) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const isActive = items?.some((item) => item.href === location.pathname);
    setOpen(isActive);

    return () => {
      setOpen(false);
    };
  }, [items, location.pathname]);

  return (
    <Collapsible
      key={label}
      asChild
      defaultOpen={open}
      open={open}
      onOpenChange={setOpen}
      className="group/collapsible"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={label}>
            {Icon && <Icon />}
            <span>{label}</span>
            <IconChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {items?.map((subItem) => (
              <SidebarMenuSubItem key={subItem.label}>
                <Link to={subItem.href}>
                  {({ isActive }) => (
                    <SidebarMenuButton isActive={isActive}>
                      {subItem.icon && <subItem.icon />}
                      <span>{subItem.label}</span>
                    </SidebarMenuButton>
                  )}
                </Link>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
