"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Ban, CheckCircle2, Search } from "lucide-react";
import { apiFetch, fmtDate } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]); const [total, setTotal] = useState(0);
  const [search, setSearch] = useState(""); const [role, setRole] = useState(""); const [premium, setPremium] = useState(""); const [page, setPage] = useState(1);
  const load = () => {
    const q = new URLSearchParams({ page: String(page), limit: "20" });
    if (search) q.set("search", search); if (role) q.set("role", role); if (premium) q.set("premium", premium);
    apiFetch(`/api/admin/users?${q}`).then(r => { setUsers(r.data); setTotal(r.total || 0); }).catch(e => toast.error(e.message));
  };
  useEffect(load, [search, role, premium, page]); // eslint-disable-line
  async function toggleBlock(u: any) { try { await apiFetch(`/api/admin/users/${u._id}/block`, { method: "PATCH", body: JSON.stringify({ isBlocked: !u.isBlocked }) }); toast.success(u.isBlocked ? "User unblocked" : "User blocked"); load(); } catch (e: any) { toast.error(e.message); } }
  async function changeUserRole(u: any, r: string) { try { await apiFetch(`/api/admin/users/${u._id}/role`, { method: "PATCH", body: JSON.stringify({ role: r }) }); toast.success("Role updated"); load(); } catch (e: any) { toast.error(e.message); } }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-52"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input className="pl-9" placeholder="Search name or email…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} /></div>
        <select className="h-10 rounded-lg border border-input bg-background px-3 text-sm w-44" value={role} onChange={e => { setRole(e.target.value); setPage(1); }}><option value="">All Roles</option><option value="customer">Customer</option><option value="vendor">Vendor</option><option value="admin">Admin</option></select>
        <select className="h-10 rounded-lg border border-input bg-background px-3 text-sm w-44" value={premium} onChange={e => { setPremium(e.target.value); setPage(1); }}><option value="">All Plans</option><option value="true">Premium</option><option value="false">Free</option></select>
      </div>
      <p className="text-sm text-muted-foreground">{total} users</p>
      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full text-sm min-w-[760px]">
          <thead><tr className="border-b text-left text-muted-foreground">{["User", "Role", "Plan", "Status", "Joined", "Actions"].map(h => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>{users.map(u => (
            <tr key={u._id} className="border-b last:border-0">
              <td className="p-3"><span className="flex items-center gap-2">{u.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={u.image} alt="" className="size-8 rounded-full object-cover" /> : <span className="grid size-8 place-items-center rounded-full bg-red-100 font-bold text-red-700">{(u.name || "U")[0]}</span>}<span><span className="font-medium block">{u.name}</span><span className="text-xs text-muted-foreground">{u.email}{u.businessName ? ` • ${u.businessName}` : ""}</span></span></span></td>
              <td className="p-3"><select className="rounded-lg border bg-background px-2 py-1 text-xs" value={u.role} onChange={e => changeUserRole(u, e.target.value)}><option value="customer">customer</option><option value="vendor">vendor</option><option value="admin">admin</option></select></td>
              <td className="p-3"><Badge value={u.premium ? "premium" : "free"} /></td>
              <td className="p-3">{u.isBlocked ? <Badge value="rejected">Blocked</Badge> : <Badge value="approved">Active</Badge>}</td>
              <td className="p-3 text-muted-foreground">{fmtDate(u.createdAt)}</td>
              <td className="p-3"><Button size="sm" variant={u.isBlocked ? "outline" : "destructive"} onClick={() => toggleBlock(u)}>{u.isBlocked ? <CheckCircle2 className="size-3.5" /> : <Ban className="size-3.5" />}{u.isBlocked ? "Unblock" : "Block"}</Button></td>
            </tr>))}</tbody>
        </table>
        {!users.length && <p className="p-8 text-center text-muted-foreground">No users match.</p>}
      </div>
      <div className="flex gap-2 justify-center"><Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button><span className="text-sm py-2">Page {page}</span><Button variant="outline" disabled={users.length < 20} onClick={() => setPage(page + 1)}>Next</Button></div>
    </div>
  );
}
