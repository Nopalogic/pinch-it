import { createAuthClient } from "better-auth/react";
import { getCookie } from "cookies-next/client";

export const AUTH_COOKIE_NAME = "token" as const;
export const AUTH_TOKEN_TYPE = "Bearer" as const;

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error(
    "[auth-client] NEXT_PUBLIC_API_URL is not defined. Add it to your .env.local file.",
  );
}

/**
 * Reads the session Bearer token from the cookie jar.
 * Returns `undefined` when no token is present so better-auth
 * falls back to its default unauthenticated behaviour.
 */
export function resolveAuthToken(): string | undefined {
  const cookieValue = getCookie(AUTH_COOKIE_NAME);
  return cookieValue ?? undefined;
}

export const authClient = createAuthClient({
  baseURL: apiUrl,
  fetchOptions: {
    credentials: "include",
    auth: {
      type: AUTH_TOKEN_TYPE,
      token: resolveAuthToken,
    },
  },
});
