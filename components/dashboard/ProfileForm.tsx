"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch, uploadImage } from "@/lib/api";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProfileForm() {
  const [me, setMe] = useState<any>(null);
  const [form, setForm] = useState({ name: "", image: "", businessName: "", phone: "", location: "" });
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { apiFetch("/api/me").then(r => { setMe(r.data); setForm({ name: r.data.name || "", image: r.data.image || "", businessName: r.data.businessName || "", phone: r.data.phone || "", location: r.data.location || "" }); }).catch(e => toast.error(e.message)); }, []);
  if (!me) return <p className="text-muted-foreground">Loading profile…</p>;
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try {
      let image = form.image || undefined;
      if (file) image = await uploadImage(file);
      // role/premium/subscription are never sent — server ignores them by design.
      const r = await apiFetch("/api/me", { method: "PATCH", body: JSON.stringify({ name: form.name, image, businessName: form.businessName, phone: form.phone, location: form.location }) });
      setMe(r.data); toast.success("Profile updated");
    } catch (err: any) { toast.error(err.message); } finally { setBusy(false); }
  }
  const set = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value });
  return (
    <form onSubmit={submit} className="max-w-xl space-y-4 rounded-2xl border bg-card p-6">
      <div className="flex items-center gap-3">
        {(file ? URL.createObjectURL(file) : form.image) ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={file ? URL.createObjectURL(file) : form.image} alt="" className="size-16 rounded-full object-cover" /> : <span className="grid size-16 place-items-center rounded-full bg-red-100 text-red-700 text-xl font-bold">{(me.name || "U")[0]}</span>}
        <div className="flex flex-wrap gap-2"><Badge value={me.role} />{me.premium ? <Badge value="premium" /> : <Badge value="free" />}{me.isBlocked && <Badge value="rejected">Blocked</Badge>}</div>
      </div>
      <div><Label>Full Name</Label><Input value={form.name} onChange={set("name")} required /></div>
      <div><Label>Email</Label><Input value={me.email} disabled /></div>
      {me.role === "vendor" && <div><Label>Business Name</Label><Input value={form.businessName} onChange={set("businessName")} /></div>}
      <div><Label>Phone</Label><Input value={form.phone} onChange={set("phone")} /></div>
      <div><Label>Location (area / city)</Label><Input value={form.location} onChange={set("location")} /></div>
      <div><Label>Profile Image</Label><Input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} /></div>
      <p className="text-xs text-muted-foreground">Role and subscription cannot be changed here — they are managed securely by the server/admin.</p>
      <Button type="submit" disabled={busy} className="bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white hover:opacity-90">{busy ? "Saving…" : "Save Changes"}</Button>
    </form>
  );
}
