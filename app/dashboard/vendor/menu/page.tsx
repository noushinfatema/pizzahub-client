"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiFetch, money } from "@/lib/api";
import { Badge, EmptyState } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function MyMenu() {
  const [items, setItems] = useState<any[] | null>(null);
  const load = () => { apiFetch("/api/vendor/menu").then(r => setItems(r.data)).catch(e => toast.error(e.message)); };
  useEffect(load, []);
  async function del(id: string) { if (!confirm("Delete this item?")) return; try { await apiFetch(`/api/vendor/menu/${id}`, { method: "DELETE" }); toast.success("Deleted"); load(); } catch (e: any) { toast.error(e.message); } }
  async function toggle(it: any) { try { await apiFetch(`/api/vendor/menu/${it._id}/availability`, { method: "PATCH", body: JSON.stringify({ isActive: it.isActive === false }) }); load(); } catch (e: any) { toast.error(e.message); } }
  if (items === null) return <p className="text-muted-foreground">Loading your menu…</p>;
  if (!items.length) return <EmptyState title="No menu items yet" message="Add your first pizza — it will be pending until admin approval." action={<Link href="/dashboard/vendor/menu/new"><Button className="mt-3 bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white">Add Menu Item</Button></Link>} />;
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(it => (
        <div key={it._id} className="overflow-hidden rounded-2xl border bg-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={it.images?.[0] || it.image} alt="" className="aspect-[4/3] w-full object-cover" />
          <div className="p-4 space-y-2">
            <p className="font-bold">{it.itemName} <span className="text-red-600">{money(it.price)}</span></p>
            <div className="flex flex-wrap gap-1"><Badge value={it.status} /><Badge value={it.category} />{it.isActive === false && <Badge value="inactive" />}</div>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link href={`/dashboard/vendor/menu/${it._id}/edit`}><Button size="sm">Edit</Button></Link>
              <Button size="sm" variant="outline" onClick={() => toggle(it)}>{it.isActive === false ? "Activate" : "Deactivate"}</Button>
              <Button size="sm" variant="destructive" onClick={() => del(it._id)}>Delete</Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
