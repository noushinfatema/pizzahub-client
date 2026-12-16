"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
export default function ProfileSettingsRedirect() {
  const router = useRouter(); const { data: session } = useSession();
  useEffect(() => {
    if (!session?.user) { router.replace("/sign-in"); return; }
    apiFetch("/api/me").then(r => router.replace(`/dashboard/${r.data.role || "customer"}/profile-settings`)).catch(() => router.replace("/sign-in"));
  }, [session, router]);
  return <p className="p-10 text-center text-muted-foreground">Loading profile settings…</p>;
}
