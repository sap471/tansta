import { Link } from "@tanstack/react-router";
import type { PropsWithChildren } from "react";

export function NotFound({ children }: PropsWithChildren) {
  return (
    <div className="min-h-svh flex items-center justify-center flex-col gap-4">
      <div className="space-y-2 p-2">
        <div className="text-gray-600 dark:text-gray-400 mb-4">
          <div className="text-2xl">404 Not Found</div>
          {children || <p>The page you are looking for does not exist.</p>}
        </div>
        <p className="flex items-center gap-2 flex-wrap">
          {/* <button
            type="button"
            onClick={() => window.history.back()}
            className="hover:underline"
          >
            Go Back
          </button> */}
          <Link to="/" className="hover:underline">
            Home
          </Link>
        </p>
      </div>
    </div>
  );
}
