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
  async function google() {
  const cb = params.get("callbackUrl");
  const path = cb?.startsWith("/") ? cb : "/";
  try {
    await signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}${path}`,
    });
  } catch (err: any) {
    toast.error(err.message || "Google sign-in failed");
  }
}

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-24 md:py-36">
      <div className="mx-auto grid w-full overflow-hidden rounded-[2rem] border bg-card shadow-xl md:grid-cols-2">
        {/* left visual panel */}
        <div className="relative hidden flex-col justify-between p-8 text-white md:flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 bg-black/55" />
          <div className="relative">
            <span className="inline-block rounded-full border border-white/40 px-3 py-1 text-xs font-bold tracking-widest">WELCOME BACK</span>
            <h2 className="mt-6 text-4xl font-black leading-tight">Your Next Slice Awaits.</h2>
            <p className="mt-3 text-white/85">Sign in to order your favourites, sell your creations, or manage PizzaHub.</p>
          </div>
          <div className="relative rounded-2xl bg-white/10 backdrop-blur p-5">
            <p className="font-semibold">“Hot &amp; fresh, right to your door.”</p>
            <p className="mt-1 text-sm text-amber-200">— PizzaHub</p>
          </div>
        </div>
        {/* right form panel */}
        <div className="p-8">
          <Link href="/" className="text-sm font-medium text-[#E63A22] hover:underline">← Back to Home</Link>
          <h1 className="mt-3 text-3xl font-extrabold">Welcome back</h1>
          <p className="text-muted-foreground mt-1">Sign in to order, sell, or manage PizzaHub.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <div><Label>Email</Label><Input required type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div><Label>Password</Label><Input required type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
        <Button type="submit" disabled={busy} className="w-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white hover:opacity-90">{busy ? "Signing in…" : "Sign In"}</Button>
        <Button type="button" variant="outline" className="w-full" onClick={google}>Continue with Google</Button>
        <p className="text-sm text-center text-muted-foreground">New here? <Link className="font-semibold text-red-600" href="/sign-up">Sign Up</Link></p>
      </form>
        </div>
      </div>
    </div>
  );
}
export default function SignInPage() { return <Suspense fallback={<div className="p-10 text-center">Loading…</div>}><SignInForm /></Suspense>; }
