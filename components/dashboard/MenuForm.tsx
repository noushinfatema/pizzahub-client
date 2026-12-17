"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch, uploadImage, CATEGORIES } from "@/lib/api";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MenuForm({ itemId }: { itemId?: string }) {
  const router = useRouter();
  const [form, setForm] = useState({ itemName: "", category: "Classic Pizzas", description: "", price: "", location: "", image: "" });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!itemId) return;
    apiFetch(`/api/vendor/menu/${itemId}`).then(r => { setForm({ itemName: r.data.itemName, category: r.data.category, description: r.data.description, price: String(r.data.price), location: r.data.location, image: r.data.image || r.data.images?.[0] || "" }); setPreview(r.data.image || r.data.images?.[0] || ""); }).catch(e => toast.error(e.message));
  }, [itemId]);
  const set = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try {
      let image = form.image;
      if (file) { image = await uploadImage(file); }
      if (!image) throw new Error("Item image is required — please upload one.");
      const body = { ...form, price: Number(form.price), image, images: [image] };
      if (itemId) { await apiFetch(`/api/vendor/menu/${itemId}`, { method: "PUT", body: JSON.stringify(body) }); toast.success("Item updated (re-approval required if it was approved)"); }
      else { await apiFetch("/api/vendor/menu", { method: "POST", body: JSON.stringify(body) }); toast.success("Item submitted — pending admin approval"); }
      router.push("/dashboard/vendor/menu");
    } catch (err: any) { toast.error(err.message); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="max-w-2xl space-y-4 rounded-2xl border bg-card p-6">
      <div><Label>Item Name</Label><Input required value={form.itemName} onChange={set("itemName")} placeholder="e.g. Margherita Blast" /></div>
      <div><Label>Category</Label><Select value={form.category} onChange={set("category")}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</Select></div>
      <div><Label>Description</Label><Textarea required value={form.description} onChange={set("description")} /></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><Label>Price ($)</Label><Input required type="number" min="0.01" step="0.01" value={form.price} onChange={set("price")} /></div>
        <div><Label>Location (area / city)</Label><Input required value={form.location} onChange={set("location")} placeholder="Dhaka — Dhanmondi" /></div>
      </div>
      <div><Label>Item Image (required, uploaded via ImgBB)</Label><Input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) { setFile(f); setPreview(URL.createObjectURL(f)); } }} />
        {preview && /* eslint-disable-next-line @next/next/no-img-element */ <img src={preview} alt="" className="mt-3 h-40 w-full rounded-xl object-cover" />}</div>
      <p className="text-xs text-muted-foreground">New items start as <b>Pending</b> until an admin approves them. Free plan: you can create at most 3 items in total (pending ones included) — upgrade to Premium for unlimited.</p>
      <Button type="submit" disabled={busy} className="bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white hover:opacity-90">{busy ? "Saving…" : itemId ? "Update Item" : "Add Menu Item"}</Button>
    </form>
  );
}
