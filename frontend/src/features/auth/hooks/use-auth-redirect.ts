import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";

interface UseAuthRedirectOptions {
  /** Destination route when an active session is detected. Defaults to "/u/home". */
  redirectTo?: string;
}

/**
 * Redirects authenticated users away from guest-only pages (sign-in, sign-up).
 *
 * Usage:
 *   useAuthRedirect();                        // redirects to "/u/home"
 *   useAuthRedirect({ redirectTo: "/dash" }); // redirects to "/dash"
 */
export function useAuthRedirect({
  redirectTo = "/u/home",
}: UseAuthRedirectOptions = {}) {
  const { data: sessionData, isPending } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && sessionData) {
      router.replace(redirectTo);
    }
  }, [isPending, sessionData, redirectTo, router]);

  return { isPending };
}
