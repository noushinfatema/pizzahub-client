"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";

function Inner() {
  const params = useSearchParams();
  const [state, setState] = useState<"loading" | "done" | "error">("loading");
  const [msg, setMsg] = useState("Verifying your payment with Stripe (server-side, no webhook)…");
  useEffect(() => {
    const sessionId = params.get("session_id");
    let tries = 0;
    async function verify() {
      await Promise.resolve();
      if (!sessionId) { setState("error"); setMsg("Missing Stripe session_id in the URL."); return; }
      try {
        await apiFetch("/api/stripe/verify-payment", { method: "POST", body: JSON.stringify({ sessionId }) });
        setState("done"); setMsg("Premium activated! You can now publish unlimited menu items.");
        toast.success("Premium activated 🎉");
      } catch (e: any) {
        tries++;
        if (tries < 3) { setMsg(`Verification retrying… (${e.message})`); setTimeout(verify, 2000); }
        else { setState("error"); setMsg(`Verification failed: ${e.message}`); }
      }
    }
    verify();
  }, [params]);
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      {state === "loading" && <Loader2 className="mx-auto size-12 animate-spin text-red-600" />}
      {state === "done" && <CheckCircle2 className="mx-auto size-16 text-emerald-600" />}
      <h1 className="mt-4 text-3xl font-extrabold">{state === "done" ? "Payment Successful!" : state === "error" ? "Verification Issue" : "Processing Payment…"}</h1>
      <p className="mt-3 text-muted-foreground">{msg}</p>
      <div className="mt-6 flex justify-center gap-3 flex-wrap">
        <Link href="/dashboard/vendor/premium"><Button className="bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white">View Premium Status</Button></Link>
        <Link href="/dashboard/vendor/menu/new"><Button variant="outline">Add a Menu Item</Button></Link>
      </div>
    </div>
  );
}
export default function PaymentSuccess() { return <Suspense fallback={<div className="p-16 text-center">Loading…</div>}><Inner /></Suspense>; }
