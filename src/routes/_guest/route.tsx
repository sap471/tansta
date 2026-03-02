import { IconLambda } from "@tabler/icons-react";
import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import { FieldDescription } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { authQueryOptions } from "@/lib/auth-queries";

export const Route = createFileRoute("/_guest")({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(authQueryOptions());

    if (user) {
      throw redirect({ to: "/" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6 -mt-20">
          <div className="flex flex-col items-center gap-2 text-center">
            <Link
              to="/"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <IconLambda className="size-6" />
              </div>
              <span className="sr-only">Tansta</span>
            </Link>
            <h1 className="text-xl font-bold">Tansta</h1>
            <FieldDescription>htdocs</FieldDescription>
          </div>

          <Separator />

          <Outlet />
        </div>
      </div>
    </div>
  );
}
