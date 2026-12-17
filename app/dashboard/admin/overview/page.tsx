"use client";
import { useEffect, useState } from "react";
import { apiFetch, money } from "@/lib/api";
import { StatCard } from "@/components/ui/badge";
function Bars({ data }: { data: [string, number][] }) {
  const max = Math.max(1, ...data.map(d => d[1]));
  return <div className="mt-4 space-y-2">{data.map(([k, v]) => <div key={k} className="flex items-center gap-3 text-sm"><span className="w-36 capitalize">{k}</span><div className="h-4 flex-1 rounded-full bg-muted overflow-hidden"><div className="h-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C]" style={{ width: `${(v / max) * 100}%` }} /></div><span className="w-10 text-right">{v}</span></div>)}</div>;
}
export default function AdminOverview() {
  const [s, setS] = useState<any>(null);
  useEffect(() => { apiFetch("/api/admin/stats").then(r => setS(r.data)).catch(() => setS({})); }, []);
  if (!s) return <p className="text-muted-foreground">Loading platform stats…</p>;
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Users" value={s.totalUsers || 0} /><StatCard title="Vendors" value={s.totalVendors || 0} sub={`${s.premiumVendors || 0} premium`} /><StatCard title="Customers" value={s.totalCustomers || 0} /><StatCard title="Menu Items" value={s.totalItems || 0} sub={`${s.pendingItems || 0} pending approval`} />
        <StatCard title="Pending Approvals" value={s.pendingItems || 0} /><StatCard title="Total Orders" value={s.totalOrders || 0} sub={`${s.pendingOrders || 0} pending`} /><StatCard title="Transactions" value={s.totalTransactions || 0} /><StatCard title="Premium Revenue" value={money(s.transactionRevenue || 0)} />
      </div>
      <div className="rounded-2xl border bg-card p-5"><h3 className="font-bold">Platform at a glance</h3><Bars data={[["users", s.totalUsers || 0], ["vendors", s.totalVendors || 0], ["customers", s.totalCustomers || 0], ["items", s.totalItems || 0], ["pending items", s.pendingItems || 0], ["orders", s.totalOrders || 0]]} /></div>
    </div>
  );
}
