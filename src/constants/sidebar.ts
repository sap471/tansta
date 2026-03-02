import { IconHome, IconUser, IconUserCog } from "@tabler/icons-react";
import type { TSidebarNavGroup } from "@/features/dashboard/types";

export const nav: TSidebarNavGroup[] = [
  {
    label: "Dashboard",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: IconHome,
      },
      {
        label: "Account Settings",
        icon: IconUserCog,
        items: [
          {
            label: "Profile",
            href: "/profile",
            icon: IconUser,
          },
        ],
      },
    ],
  },
];
