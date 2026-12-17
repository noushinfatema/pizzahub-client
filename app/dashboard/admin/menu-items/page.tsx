"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch, money } from "@/lib/api";
import { Badge, EmptyState } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminMenu() {
  const [items, setItems] = useState<any[] | null>(null);
  const [status, setStatus] = useState(""); const [search, setSearch] = useState("");
  const load = () => {
    const q = new URLSearchParams({ limit: "50" });
    if (status) q.set("status", status); if (search) q.set("search", search);
    apiFetch(`/api/admin/menu?${q}`).then(r => setItems(r.data)).catch(e => toast.error(e.message));
  };
  useEffect(load, [status, search]);
  async function act(id: string, s: string) { try { await apiFetch(`/api/admin/menu/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: s }) }); toast.success(`Item ${s}`); load(); } catch (e: any) { toast.error(e.message); } }
  async function del(id: string) { if (!confirm("Delete this item permanently?")) return; try { await apiFetch(`/api/admin/menu/${id}`, { method: "DELETE" }); toast.success("Deleted"); load(); } catch (e: any) { toast.error(e.message); } }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Input className="max-w-72" placeholder="Search items…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="h-10 rounded-lg border border-input bg-background px-3 text-sm" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All Statuses</option>{["pending", "approved", "rejected", "inactive"].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {items === null ? <p className="text-muted-foreground">Loading items…</p> : !items.length ? <EmptyState title="No items" message="Nothing matches this filter." /> : (
        <div className="overflow-x-auto rounded-2xl border bg-card"><table className="w-full text-sm min-w-[820px]">
          <thead><tr className="border-b text-left text-muted-foreground">{["Item", "Vendor", "Category", "Price", "Location", "Status", "Actions"].map(h => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>{items.map(it => (
            <tr key={it._id} className="border-b last:border-0 align-top">
              <td className="p-3"><span className="flex gap-2 items-center">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={it.images?.[0] || it.image} alt="" className="size-12 rounded-lg object-cover" /><span><b>{it.itemName}</b><span className="block text-xs text-muted-foreground line-clamp-1 max-w-56">{it.description}</span></span></span></td>
              <td className="p-3">{it.vendor?.businessName || it.vendor?.name || "—"}<span className="block text-xs text-muted-foreground">{it.vendor?.email}</span>{it.vendor?.premium && <Badge value="premium" />}</td>
              <td className="p-3">{it.category}</td><td className="p-3">{money(it.price)}</td><td className="p-3">{it.location}</td>
              <td className="p-3"><Badge value={it.status} />{it.isActive === false && <span className="block text-xs mt-1">inactive</span>}</td>
              <td className="p-3"><div className="flex flex-wrap gap-1.5">
                {it.status !== "approved" && <Button size="sm" className="bg-[#06994C] text-white hover:bg-[#05753B]" onClick={() => act(it._id, "approved")}>Approve</Button>}
                {it.status !== "rejected" && <Button size="sm" variant="destructive" onClick={() => act(it._id, "rejected")}>Reject</Button>}
                {it.status === "approved" && <Button size="sm" variant="outline" onClick={() => act(it._id, "inactive")}>Deactivate</Button>}
                <Button size="sm" variant="ghost" onClick={() => del(it._id)}>Delete</Button>
              </div></td>
            </tr>))}</tbody>
        </table></div>
      )}
    </div>
  );
}
