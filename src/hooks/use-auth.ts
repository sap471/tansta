import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { authQueryOptions } from "@/lib/auth-queries";

export function useAuth() {
  const { data: user, isPending, refetch } = useQuery(authQueryOptions());

  return { user, isPending, refetch };
}

export function useAuthSuspense() {
  const {
    data: user,
    isPending,
    refetch,
  } = useSuspenseQuery(authQueryOptions());

  return { user, isPending, refetch };
}
