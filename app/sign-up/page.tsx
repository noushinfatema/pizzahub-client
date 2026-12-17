"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signUp, signIn, roleHome } from "@/lib/auth-client";
import { uploadImage } from "@/lib/api";
import { Input, Label, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignUp() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer", businessName: "" });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: string) => (e: any) => setForm({ ...form, [k]: e.target.value });

  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return;
    if (!f.type.startsWith("image/")) return toast.error("Please choose an image file.");
    if (f.size > 5 * 1024 * 1024) return toast.error("Image must be under 5MB.");
    setFile(f); setPreview(URL.createObjectURL(f));
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(form.password)) return toast.error("Password must be 6+ characters with upper & lower case.");
    setBusy(true);
    try {
      let image: string | undefined = undefined;
      if (file) { image = await uploadImage(file); toast.success("Profile image uploaded"); }
      const r: any = await signUp.email({ name: form.name, email: form.email, password: form.password, image, role: form.role, businessName: form.role === "vendor" ? form.businessName : undefined } as any);
      if (r.error) throw new Error(r.error.message || "Sign up failed");
      toast.success("Account created! Welcome to PizzaHub 🍕");
      router.push(roleHome(form.role)); router.refresh();
    } catch (err: any) { toast.error(err.message || "Sign up failed"); } finally { setBusy(false); }
  }
  async function google() {
  try {
    await signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/`,
    });
  } catch (err: any) {
    toast.error(err.message || "Google sign-in failed");
  }
}

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-24 md:py-36">
      <div className="mx-auto grid w-full overflow-hidden rounded-[2rem] border bg-card shadow-xl md:grid-cols-2">
        <div className="relative hidden flex-col justify-between p-8 text-white md:flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 bg-black/55" />
          <div className="relative">
            <span className="inline-block rounded-full border border-white/40 px-3 py-1 text-xs font-bold tracking-widest">JOIN PIZZAHUB</span>
            <h2 className="mt-6 text-4xl font-black leading-tight">Your Slice Awaits.</h2>
            <p className="mt-3 text-white/85">Order from local shops — or open your restaurant and reach hungry customers.</p>
          </div>
          <div className="relative rounded-2xl bg-white/10 backdrop-blur p-5">
            <p className="font-semibold">“That first cheesy bite says it all.”</p>
            <p className="mt-1 text-sm text-amber-200">— PizzaHub</p>
          </div>
        </div>
        <div className="p-8">
          <Link href="/" className="text-sm font-medium text-[#E63A22] hover:underline">← Back to Home</Link>
          <h1 className="mt-3 text-3xl font-extrabold">Create your account</h1>
          <p className="text-muted-foreground mt-1">Join as a customer or open your restaurant.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <div><Label>Full Name</Label><Input required value={form.name} onChange={set("name")} placeholder="Your name" /></div>
        <div><Label>Email</Label><Input required type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" /></div>
        <div><Label>Password</Label><Input required type="password" value={form.password} onChange={set("password")} placeholder="6+ chars, upper & lower case" /><p className="text-xs text-muted-foreground mt-1">Minimum 6 characters, one uppercase, one lowercase.</p></div>
        <div><Label>Account Role</Label><Select value={form.role} onChange={set("role")}><option value="customer">Customer</option><option value="vendor">Vendor (Restaurant Owner)</option></Select><p className="text-xs text-muted-foreground mt-1">Admin accounts are assigned securely by the platform team — never via sign-up.</p></div>
        {form.role === "vendor" && <div><Label>Business Name</Label><Input value={form.businessName} onChange={set("businessName")} placeholder="e.g. Slice House" /></div>}
        <div>
          <Label>Profile Image (optional)</Label>
          {preview ? (
            <div className="flex items-center gap-3 mt-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Profile preview" className="size-16 rounded-full object-cover" />
              <div className="flex gap-2">
                <label className="cursor-pointer rounded-lg border px-3 py-1.5 text-sm hover:bg-muted">Change<input type="file" accept="image/*" className="hidden" onChange={pick} /></label>
                <button type="button" onClick={() => { setFile(null); setPreview(""); }} className="rounded-lg border px-3 py-1.5 text-sm text-red-600 hover:bg-red-50">Remove</button>
              </div>
            </div>
          ) : <Input type="file" accept="image/*" onChange={pick} />}
        </div>
        <Button type="submit" disabled={busy} className="w-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white hover:opacity-90">{busy ? "Creating account…" : "Sign Up"}</Button>
        <Button type="button" variant="outline" className="w-full" onClick={google}>Continue with Google</Button>
        <p className="text-sm text-center text-muted-foreground">Already have an account? <Link className="font-semibold text-red-600" href="/sign-in">Sign In</Link></p>
      </form>
        </div>
      </div>
    </div>
  );
}
