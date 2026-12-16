"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, roleHome } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
export default function DashboardIndex() {
  const router = useRouter(); const { data: session } = useSession();
  useEffect(() => {
    if (!session?.user) return;
    apiFetch("/api/me").then(r => router.replace(roleHome(r.data.role))).catch(() => router.replace("/sign-in"));
  }, [session, router]);
  return <p className="p-8 text-muted-foreground">Redirecting to your dashboard…</p>;
}
