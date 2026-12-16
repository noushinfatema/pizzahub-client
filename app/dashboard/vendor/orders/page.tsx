"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch, fmtDate, money } from "@/lib/api";
import { Badge, EmptyState } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";

export default function VendorOrders() {
  const [orders, setOrders] = useState<any[] | null>(null);
  const [filter, setFilter] = useState("");
  const load = () => { apiFetch(`/api/vendor/orders${filter ? `?status=${filter}` : ""}`).then(r => setOrders(r.data)).catch(e => toast.error(e.message)); };
  useEffect(load, [filter]); // eslint-disable-line
  async function act(id: string, status: string) {
    try { await apiFetch(`/api/vendor/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); toast.success(`Order ${status}`); load(); } catch (e: any) { toast.error(e.message); }
  }
  if (orders === null) return <p className="text-muted-foreground">Loading orders…</p>;
  return (
    <div className="space-y-4">
      <div className="max-w-56"><Select value={filter} onChange={e => setFilter(e.target.value)}><option value="">All Statuses</option>{["pending", "accepted", "rejected", "cancelled", "completed"].map(s => <option key={s} value={s}>{s}</option>)}</Select></div>
      {!orders.length ? <EmptyState title="No incoming orders" message="Customer orders for your items will appear here." /> : orders.map(o => (
        <div key={o._id} className="flex flex-wrap gap-4 rounded-2xl border bg-card p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={o.productImage || o.item?.image || ""} alt="" className="size-20 rounded-xl object-cover" />
          <div className="min-w-52 flex-1">
            <p className="font-bold">{o.productName} × {o.quantity}</p>
            <p className="text-sm text-muted-foreground">Customer: {o.customer?.name} ({o.customer?.email})</p>
            <p className="text-sm text-muted-foreground">Delivery: {o.deliveryDate} • {o.deliveryAddress}</p>
            {o.message && <p className="text-sm">Message: “{o.message}”</p>}
            <p className="text-xs text-muted-foreground">{fmtDate(o.createdAt)}</p>
          </div>
          <div className="flex flex-col items-end gap-2"><Badge value={o.status} /><span className="font-bold">{money(o.totalAmount)}</span>
            {o.status === "pending" && <div className="flex gap-2"><Button size="sm" className="bg-emerald-600 text-white hover:bg-emerald-700" onClick={() => act(o._id, "accepted")}>Accept</Button><Button size="sm" variant="destructive" onClick={() => act(o._id, "rejected")}>Reject</Button></div>}
            {o.status === "accepted" && <Button size="sm" onClick={() => act(o._id, "completed")}>Mark Completed</Button>}
          </div>
        </div>
      ))}
    </div>
  );
}
