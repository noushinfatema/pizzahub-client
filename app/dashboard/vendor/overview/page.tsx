"use client";
import { useEffect, useState } from "react";
import { apiFetch, money } from "@/lib/api";
import { StatCard, Badge } from "@/components/ui/badge";
function Bars({ data }: { data: [string, number][] }) {
  const max = Math.max(1, ...data.map(d => d[1]));
  return <div className="mt-4 space-y-2">{data.map(([k, v]) => <div key={k} className="flex items-center gap-3 text-sm"><span className="w-28 capitalize">{k}</span><div className="h-4 flex-1 rounded-full bg-muted overflow-hidden"><div className="h-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C]" style={{ width: `${(v / max) * 100}%` }} /></div><span className="w-8 text-right">{v}</span></div>)}</div>;
}
export default function VendorOverview() {
  const [s, setS] = useState<any>(null);
  useEffect(() => { apiFetch("/api/vendor/stats").then(r => setS(r.data)).catch(() => setS({})); }, []);
  if (!s) return <p className="text-muted-foreground">Loading overview…</p>;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border bg-card p-4"><span className="font-semibold">Current plan:</span><Badge value={s.premium ? "premium" : "free"} /><span className="text-sm text-muted-foreground">{s.premium ? "Unlimited active items + featured placement." : "Free: max 3 items total (pending included)."}</span></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Menu Items" value={s.totalItems || 0} /><StatCard title="Active / Approved" value={s.activeItems || 0} /><StatCard title="Pending Items" value={s.pendingItems || 0} /><StatCard title="Incoming Orders" value={s.totalOrders || 0} />
        <StatCard title="Pending Orders" value={s.pendingOrders || 0} /><StatCard title="Accepted Orders" value={s.acceptedOrders || 0} /><StatCard title="Rejected" value={s.rejectedOrders || 0} /><StatCard title="Completed" value={s.completedOrders || 0} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-5"><h3 className="font-bold">Orders by status</h3><Bars data={[["pending", s.pendingOrders || 0], ["accepted", s.acceptedOrders || 0], ["rejected", s.rejectedOrders || 0], ["cancelled", s.cancelledOrders || 0], ["completed", s.completedOrders || 0]]} /></div>
        <div className="rounded-2xl border bg-card p-5"><h3 className="font-bold">Menu</h3><Bars data={[["approved", s.approvedItems || 0], ["pending", s.pendingItems || 0], ["total", s.totalItems || 0]]} /></div>
      </div>
      <div className="rounded-2xl border bg-card p-5"><h3 className="font-bold">Recent incoming orders</h3>
        {s.recentOrders?.length ? s.recentOrders.map((o: any) => <div key={o._id} className="flex flex-wrap items-center gap-3 border-b py-3 last:border-0"><span className="flex-1 min-w-40 font-medium">{o.productName}</span><span className="text-sm">{money(o.totalAmount)}</span><Badge value={o.status} /></div>) : <p className="mt-2 text-sm text-muted-foreground">No orders yet.</p>}</div>
    </div>
  );
}
