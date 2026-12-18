import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

const baseURL = (
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000"
).replace(/\/+$/, "");

export const authClient = createAuthClient({
  baseURL,
  fetchOptions: {
    credentials: "include",
  },
  plugins: [jwtClient()],
});

export const { signIn, signUp, signOut, useSession } = authClient;

export type Role = "customer" | "vendor" | "admin";
export const roleHome = (role?: string | null) =>
  role === "admin"
    ? "/dashboard/admin/overview"
    : role === "vendor"
      ? "/dashboard/vendor/overview"
      : "/dashboard/customer/overview";
