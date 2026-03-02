import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "../theme/theme-toggle";
import { NavUser } from "./nav-user";

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between gap-4 h-14 px-6 border-b">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
      </div>

      <div className="flex items-center gap-1.5">
        <ThemeToggle variant="ghost" />
        <NavUser />
      </div>
    </header>
  );
}
