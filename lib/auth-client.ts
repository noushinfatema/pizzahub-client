import { createAuthClient } from "better-auth/react";

// Better Auth runs on the Express server — there are NO Next.js API routes.
const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
export const authClient = createAuthClient({ baseURL });
export const { signIn, signUp, signOut, useSession } = authClient;

export type Role = "customer" | "vendor" | "admin";
export const roleHome = (role?: string | null) =>
  role === "admin" ? "/dashboard/admin/overview" : role === "vendor" ? "/dashboard/vendor/overview" : "/dashboard/customer/overview";
