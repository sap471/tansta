import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuthSuspense } from "@/hooks/use-auth";
import { authClient } from "@/lib/auth-client";

export function AuthCard() {
  const navigate = useNavigate();
  const { user, isPending, refetch } = useAuthSuspense();

  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (error) {
      console.error(error);
      return;
    }

    toast.success("Logout successful");
    await refetch();
    await navigate({ to: "/" });
  };

  if (isPending) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return (
      <Button asChild>
        <Link to="/login">
          <span>Login</span>
        </Link>
      </Button>
    );
  }

  return (
    <div className="text-center">
      <div className="">Logged in as {user.email}</div>
      <div className="space-x-2">
        <Button size="sm" asChild>
          <Link to="/dashboard">
            <span>Dashboard</span>
          </Link>
        </Button>
        <Button variant="secondary" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  );
}
