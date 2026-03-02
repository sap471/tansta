import { createFileRoute } from "@tanstack/react-router";
import { ProfileCard } from "@/features/dashboard/profile/profile-card";

export const Route = createFileRoute("/_authed/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-full lg:max-w-[64em] mx-auto">
      <ProfileCard />
    </div>
  );
}
