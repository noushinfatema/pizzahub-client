"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { signIn, roleHome } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function SignInForm() {
  const router = useRouter(); const params = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try {
      const r: any = await signIn.email({ email, password });
      if (r.error) throw new Error(r.error.message || "Invalid email or password");
      let dest = params.get("callbackUrl") || "/";
      try { const me = await apiFetch("/api/me"); if (!params.get("callbackUrl")) dest = roleHome(me.data.role); } catch {}
      toast.success("Welcome back to PizzaHub!");
      router.push(dest.startsWith("/") ? dest : "/"); router.refresh();
    } catch (err: any) { toast.error(err.message || "Sign in failed"); } finally { setBusy(false); }
  }
  async function google() { try { await signIn.social({ provider: "google", callbackURL: "/" }); } catch (err: any) { toast.error(err.message || "Google sign-in failed"); } }
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-extrabold text-center">Welcome back</h1>
      <p className="text-center text-muted-foreground mt-1">Sign in to order, sell, or manage PizzaHub.</p>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
        <div><Label>Email</Label><Input required type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div><Label>Password</Label><Input required type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
        <Button type="submit" disabled={busy} className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white hover:opacity-90">{busy ? "Signing in…" : "Sign In"}</Button>
        <Button type="button" variant="outline" className="w-full" onClick={google}>Continue with Google</Button>
        <p className="text-sm text-center text-muted-foreground">New here? <Link className="font-semibold text-red-600" href="/sign-up">Sign Up</Link></p>
      </form>
    </div>
  );
}
export default function SignInPage() { return <Suspense fallback={<div className="p-10 text-center">Loading…</div>}><SignInForm /></Suspense>; }
