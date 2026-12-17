"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Crown, Check } from "lucide-react";
import { apiFetch, fmtDate, money } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function PremiumPage() {
  const [st, setSt] = useState<any>(null); const [busy, setBusy] = useState(false);
  const load = () => { apiFetch("/api/stripe/payment-status").then(r => setSt(r.data)).catch(e => toast.error(e.message)); };
  useEffect(load, []);
  async function upgrade() {
    setBusy(true);
    try {
      const r = await apiFetch("/api/stripe/create-checkout-session", { method: "POST", body: "{}" });
      window.location.href = r.data.url;
    } catch (e: any) { toast.error(e.message); setBusy(false); }
  }
  if (!st) return <p className="text-muted-foreground">Loading subscription…</p>;
  const premium = st.premium || st.subscriptionPlan === "premium";
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6"><h3 className="font-bold">Free</h3><p className="mt-1 text-2xl font-extrabold">$0</p><ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">{["Max 3 menu items total", "Basic vendor dashboard", "Order management"].map(f => <li key={f} className="flex gap-2"><Check className="size-4 text-emerald-600" />{f}</li>)}</ul>{!premium && <p className="mt-3 text-sm font-semibold">Current plan</p>}</div>
        <div className="rounded-2xl border-2 border-red-500 bg-card p-6 relative">
          <span className="absolute -top-3 right-4"><Badge value="premium">Premium</Badge></span>
          <h3 className="font-bold flex items-center gap-2"><Crown className="size-5 text-orange-500" /> Premium</h3>
          <p className="mt-1 text-2xl font-extrabold">One-time payment</p>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">{["Unlimited active menu items", "Premium vendor badge", "Featured placement on homepage", "All Free features"].map(f => <li key={f} className="flex gap-2"><Check className="size-4 text-emerald-600" />{f}</li>)}</ul>
          {premium ? <p className="mt-4 font-semibold text-emerald-600">Premium is active on your account ✓</p> : <Button onClick={upgrade} disabled={busy} className="mt-4 w-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white hover:opacity-90">{busy ? "Redirecting to Stripe…" : "Upgrade to Premium"}</Button>}
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-5"><h3 className="font-bold">Payment history</h3>
        {st.payments?.length ? <div className="mt-3 space-y-2">{st.payments.map((p: any) => <div key={p._id} className="flex flex-wrap items-center gap-3 border-b pb-2 last:border-0 text-sm"><span className="flex-1 min-w-40">{money(p.amount)} {String(p.currency || "usd").toUpperCase()}</span><Badge value={p.status} /><span className="text-muted-foreground">{fmtDate(p.createdAt)}</span><span className="font-mono text-xs truncate max-w-48">{p.stripeSessionId}</span></div>)}</div> : <p className="mt-2 text-sm text-muted-foreground">No Premium payments yet.</p>}</div>
    </div>
  );
}
