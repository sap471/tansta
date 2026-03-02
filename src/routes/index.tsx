import { IconBrandGithub, IconLambda } from "@tabler/icons-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { FieldDescription } from "@/components/ui/field";
import { AuthCard } from "@/features/auth/auth-card";
import { ThemeToggle } from "@/features/theme/theme-toggle";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm border p-6 shadow-md">
        <div className="flex flex-col gap-6">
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
            <FieldDescription>
              a tanstack start starter template
            </FieldDescription>
          </div>

          <Suspense>
            <AuthCard />
          </Suspense>

          <div className="flex items-center justify-center gap-1">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener"
                className="hover:text-gray-400"
              >
                <IconBrandGithub />
              </a>
            </Button>

            <ThemeToggle variant="ghost" size="icon" />
          </div>
        </div>
      </div>
    </div>
  );
}
