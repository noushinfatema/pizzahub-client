"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch, fmtDate, money } from "@/lib/api";
import { Badge, EmptyState } from "@/components/ui/badge";
export default function Transactions() {
  const [txns, setTxns] = useState<any[] | null>(null);
  useEffect(() => { apiFetch("/api/admin/transactions").then(r => setTxns(r.data)).catch(e => toast.error(e.message)); }, []);
  if (txns === null) return <p className="text-muted-foreground">Loading transactions…</p>;
  if (!txns.length) return <EmptyState title="No transactions yet" message="Vendor Premium payments (verified server-side via Stripe, no webhook) will appear here. Records are read-only." />;
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card"><table className="w-full text-sm min-w-[760px]">
      <thead><tr className="border-b text-left text-muted-foreground">{["Vendor", "Plan", "Amount", "Status", "Stripe Session", "Date", "Premium"].map(h => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
      <tbody>{txns.map(t => <tr key={t._id} className="border-b last:border-0"><td className="p-3"><b>{t.vendor?.name}</b><span className="block text-xs text-muted-foreground">{t.vendor?.email}</span></td><td className="p-3 capitalize">{t.plan}</td><td className="p-3">{money(t.amount)} {String(t.currency || "").toUpperCase()}</td><td className="p-3"><Badge value={t.status} /></td><td className="p-3 font-mono text-xs max-w-44 truncate" title={t.stripeSessionId}>{t.stripeSessionId}</td><td className="p-3">{fmtDate(t.createdAt)}</td><td className="p-3">{t.status === "paid" ? <Badge value="premium">Active</Badge> : "—"}</td></tr>)}</tbody>
    </table></div>
  );
}
