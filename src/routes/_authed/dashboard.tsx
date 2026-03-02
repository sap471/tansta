import { createFileRoute } from "@tanstack/react-router";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/_authed/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  const { user } = Route.useRouteContext();
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome {user?.name}!</CardTitle>
          <CardDescription>This is your dashboard.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
