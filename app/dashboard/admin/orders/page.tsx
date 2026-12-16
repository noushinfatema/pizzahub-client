"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch, fmtDate, money } from "@/lib/api";
import { Badge, EmptyState } from "@/components/ui/badge";
export default function AdminOrders() {
  const [orders, setOrders] = useState<any[] | null>(null); const [filter, setFilter] = useState("");
  useEffect(() => { apiFetch(`/api/admin/orders${filter ? `?status=${filter}` : ""}`).then(r => setOrders(r.data)).catch(e => toast.error(e.message)); }, [filter]);
  if (orders === null) return <p className="text-muted-foreground">Loading orders…</p>;
  return (
    <div className="space-y-4">
      <select className="h-10 rounded-lg border border-input bg-background px-3 text-sm" value={filter} onChange={e => setFilter(e.target.value)}><option value="">All Statuses</option>{["pending", "accepted", "rejected", "cancelled", "completed"].map(s => <option key={s} value={s}>{s}</option>)}</select>
      {!orders.length ? <EmptyState title="No orders" message="Marketplace orders will appear here." /> : (
        <div className="overflow-x-auto rounded-2xl border bg-card"><table className="w-full text-sm min-w-[820px]">
          <thead><tr className="border-b text-left text-muted-foreground">{["Item", "Customer", "Vendor", "Qty", "Total", "Delivery", "Status", "Date"].map(h => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>{orders.map(o => <tr key={o._id} className="border-b last:border-0"><td className="p-3 font-medium">{o.productName || o.item?.itemName}</td><td className="p-3">{o.customer?.name}<span className="block text-xs text-muted-foreground">{o.customer?.email}</span></td><td className="p-3">{o.vendor?.businessName || o.vendor?.name}</td><td className="p-3">{o.quantity}</td><td className="p-3">{money(o.totalAmount)}</td><td className="p-3">{o.deliveryDate}</td><td className="p-3"><Badge value={o.status} /></td><td className="p-3">{fmtDate(o.createdAt)}</td></tr>)}</tbody>
        </table></div>
      )}
    </div>
  );
}
