"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, fmtDate, money } from "@/lib/api";
import { StatCard, Badge, EmptyState } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function Bars({ data }: { data: [string, number][] }) {
  const max = Math.max(1, ...data.map(d => d[1]));
  return <div className="mt-4 space-y-2">{data.map(([k, v]) => <div key={k} className="flex items-center gap-3 text-sm"><span className="w-24 capitalize">{k}</span><div className="h-4 flex-1 rounded-full bg-muted overflow-hidden"><div className="h-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C]" style={{ width: `${(v / max) * 100}%` }} /></div><span className="w-8 text-right">{v}</span></div>)}</div>;
}
export default function CustomerOverview() {
  const [s, setS] = useState<any>(null);
  useEffect(() => { apiFetch("/api/customer/stats").then(r => setS(r.data)).catch(() => setS({})); }, []);
  if (!s) return <p className="text-muted-foreground">Loading overview…</p>;
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Orders" value={s.total || 0} /><StatCard title="Pending" value={s.pending || 0} /><StatCard title="Accepted" value={s.accepted || 0} /><StatCard title="Rejected / Cancelled" value={(s.rejected || 0) + (s.cancelled || 0)} />
      </div>
      <div className="rounded-2xl border bg-card p-5"><h3 className="font-bold">Orders by status</h3><Bars data={[["pending", s.pending || 0], ["accepted", s.accepted || 0], ["rejected", s.rejected || 0], ["cancelled", s.cancelled || 0], ["completed", s.completed || 0]]} /></div>
      <div className="rounded-2xl border bg-card p-5">
        <div className="flex justify-between"><h3 className="font-bold">Recent Orders</h3><Link href="/dashboard/customer/orders" className="text-sm font-semibold text-red-600">View all</Link></div>
        {s.recent?.length ? <div className="mt-4 space-y-3">{s.recent.map((o: any) => <div key={o._id} className="flex flex-wrap items-center gap-3 border-b pb-3 last:border-0"><span className="font-medium flex-1 min-w-40">{o.productName || o.item?.itemName}</span><span className="text-sm text-muted-foreground">{fmtDate(o.createdAt)}</span><span className="text-sm">{money(o.totalAmount)}</span><Badge value={o.status} /></div>)}</div> : <EmptyState title="No orders yet" message="Browse the menu and place your first order." action={<Link href="/menu"><Button className="mt-3 bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white">Browse Menu</Button></Link>} />}
      </div>
    </div>
  );
}
