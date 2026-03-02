import { IconLoader2, IconLogout } from "@tabler/icons-react";
import { Link, useNavigate } from "@tanstack/react-router";
import type React from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { authClient } from "@/lib/auth-client";
import { getInitials } from "@/lib/utils";

export function NavUser({ ...props }: React.ComponentProps<typeof Button>) {
  const navigate = useNavigate();
  const { user, isPending, refetch } = useAuth();

  if (!user || isPending) {
    return (
      <Button variant="ghost" size="icon" {...props}>
        <IconLoader2 className="animate-spin" />
      </Button>
    );
  }

  const handleLogout = async () => {
    toast.loading("Logging out...", { id: "logout" });
    const { error } = await authClient.signOut();
    if (error) {
      console.error(error);
      toast.error("Failed to logout", { id: "logout" });
      return;
    }

    toast.success("Logged out successfully", { id: "logout" });
    await refetch();
    await navigate({ to: "/login" });
  };

  const initial = getInitials(user.name);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" {...props}>
          <Avatar>
            {user.image && (
              <AvatarImage src={user.image} alt={user.name ?? "User"} />
            )}
            <AvatarFallback>{initial}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-64" align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <Link to="/profile">
            <DropdownMenuItem aria-label="Profile">
              <div className="flex items-center gap-2">
                <Avatar>
                  {user.image && (
                    <AvatarImage src={user.image} alt={user.name ?? "User"} />
                  )}
                  <AvatarFallback>{initial}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{user?.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {user?.email}
                  </span>
                </div>
              </div>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => handleLogout()}
        >
          <IconLogout />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
