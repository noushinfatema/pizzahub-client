"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch, fmtDate, money } from "@/lib/api";
import { Badge, EmptyState } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function OrderTimeline({ status }: { status: string }) {
  const steps = ["pending", "accepted", "completed"];
  if (["rejected", "cancelled"].includes(status)) return <p className="text-sm font-medium text-red-600 capitalize">Order {status}</p>;
  const idx = steps.indexOf(status);
  return <div className="flex items-center gap-1 mt-2">{steps.map((s, i) => <span key={s} className="flex items-center gap-1"><span className={`size-2.5 rounded-full ${i <= idx ? "bg-red-600" : "bg-zinc-300 dark:bg-zinc-700"}`} /><span className={`text-xs capitalize ${i <= idx ? "font-semibold" : "text-muted-foreground"}`}>{s}</span>{i < steps.length - 1 && <span className="w-4 h-px bg-zinc-300 dark:bg-zinc-700" />}</span>)}</div>;
}
export default function MyOrders() {
  const [orders, setOrders] = useState<any[] | null>(null);
  const load = () => { apiFetch("/api/customer/orders").then(r => setOrders(r.data)).catch(e => toast.error(e.message)); };
  useEffect(load, []);
  async function cancel(id: string) {
    if (!confirm("Cancel this pending order?")) return;
    try { await apiFetch(`/api/customer/orders/${id}/cancel`, { method: "PATCH" }); toast.success("Order cancelled"); load(); } catch (e: any) { toast.error(e.message); }
  }
  if (orders === null) return <p className="text-muted-foreground">Loading your orders…</p>;
  if (!orders.length) return <EmptyState title="No orders yet" message="Your orders will appear here." action={<Link href="/menu"><Button className="mt-3 bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white">Browse Menu</Button></Link>} />;
  return (
    <div className="space-y-4">
      {orders.map(o => (
        <div key={o._id} className="flex flex-wrap gap-4 rounded-2xl border bg-card p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={o.productImage || o.item?.image || o.item?.images?.[0] || ""} alt="" className="size-20 rounded-xl object-cover" />
          <div className="min-w-52 flex-1">
            <p className="font-bold">{o.productName || o.item?.itemName} <span className="text-sm font-normal text-muted-foreground">× {o.quantity}</span></p>
            <p className="text-sm text-muted-foreground">Vendor: {o.vendor?.businessName || o.vendor?.name || "—"}</p>
            <p className="text-sm text-muted-foreground">Delivery: {o.deliveryDate} • {o.deliveryAddress}</p>
            <p className="text-xs text-muted-foreground">Requested: {fmtDate(o.createdAt)}{o.message ? ` • “${o.message}”` : ""}</p>
            <OrderTimeline status={o.status} />
          </div>
          <div className="flex flex-col items-end gap-2"><Badge value={o.status} /><span className="font-bold">{money(o.totalAmount)}</span>
            {o.status === "pending" && <Button size="sm" variant="destructive" onClick={() => cancel(o._id)}>Cancel Order</Button>}</div>
        </div>
      ))}
    </div>
  );
}
