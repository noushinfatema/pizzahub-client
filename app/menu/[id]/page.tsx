"use client";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Store, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { apiFetch, money } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge, EmptyState } from "@/components/ui/badge";

export default function ItemDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [item, setItem] = useState<any>(null);
  const [error, setError] = useState("");
  const [idx, setIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [placing, setPlacing] = useState(false);
  const [me, setMe] = useState<any>(null);

  // Details are for signed-in users only: logged-out visitors go to Sign In
  // (and return to this item afterwards via callbackUrl — handled on the sign-in page).
  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(`/sign-in?callbackUrl=${encodeURIComponent(`/menu/${id}`)}`);
    }
  }, [isPending, session?.user, id, router]);

  useEffect(() => {
    if (!session?.user) return; // don't even fetch the item until signed in
    apiFetch(`/api/menu/${id}`).then(r => setItem(r.data)).catch(e => setError(e.message));
    apiFetch("/api/me").then(r => setMe(r.data)).catch(() => {});
  }, [id, session?.user]);

  // While the session is being checked — or if we're about to redirect — show no item content.
  if (isPending || !session?.user) {
    return <div className="p-16 text-center text-muted-foreground">Checking your sign-in…</div>;
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!session?.user) { router.push("/sign-in"); return; }
    if (me?.role !== "customer") return toast.error(me?.role === "vendor" ? "Vendors cannot order their own items." : "Only customers can place orders.");
    setPlacing(true);
    try {
      const r = await apiFetch("/api/orders", { method: "POST", body: JSON.stringify({ itemId: id, quantity: qty, deliveryDate: date, deliveryAddress: address, message }) });
      toast.success(`Order placed! Total ${money(r.data.totalAmount)}`);
      router.push("/dashboard/customer/orders");
    } catch (err: any) { toast.error(err.message); } finally { setPlacing(false); }
  }

  if (error) return <div className="mx-auto max-w-3xl px-4 py-16"><EmptyState title="Item not found" message={error} /></div>;
  if (!item) return <div className="p-16 text-center text-muted-foreground">Loading item…</div>;
  const images = item.images?.length ? item.images : [item.image].filter(Boolean);
  const mine = me && String(me._id || me.id) === String(item.vendorId);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 grid gap-10 lg:grid-cols-2">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[idx] || images[0]} alt={item.itemName} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        {images.length > 1 && <div className="mt-3 flex gap-2">{images.map((src: string, i: number) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={src} alt="" onClick={() => setIdx(i)} className={`h-20 w-24 cursor-pointer rounded-lg object-cover ${i === idx ? "ring-2 ring-red-500" : ""}`} />))}</div>}
      </div>
      <div>
        <div className="flex flex-wrap gap-2"><Badge value={item.category} />{item.vendor?.premium && <Badge value="premium" />}</div>
        <h1 className="mt-3 text-3xl font-extrabold">{item.itemName}</h1>
        <p className="mt-2 text-2xl font-extrabold text-red-600 dark:text-orange-400">{money(item.price)}</p>
        <p className="mt-3 text-muted-foreground leading-relaxed">{item.description}</p>
        <div className="mt-4 space-y-1.5 text-sm">
          <p className="flex items-center gap-2"><MapPin className="size-4" /> {item.location}</p>
          <p className="flex items-center gap-2"><Store className="size-4" /> {item.vendor?.businessName || item.vendor?.name || "PizzaHub Vendor"} {item.vendor?.premium ? "(Premium)" : ""}</p>
        </div>

        <form onSubmit={placeOrder} className="mt-8 rounded-2xl border bg-card p-5 space-y-4">
          <h2 className="font-bold flex items-center gap-2"><CalendarDays className="size-5" /> Place an Order</h2>
          {mine ? <p className="text-sm text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 rounded-lg p-3">This is your item — vendors cannot order their own items.</p>
          : me?.role === "admin" ? <p className="text-sm text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 rounded-lg p-3">Admins cannot place customer orders.</p>
          : !session?.user ? <p className="text-sm text-muted-foreground">You must be signed in as a customer to order. <button type="button" className="font-semibold text-red-600" onClick={() => router.push("/sign-in")}>Sign in</button></p> : null}
          <div><Label>Quantity</Label><Input type="number" min={1} max={50} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value) || 1))} /></div>
          <div><Label>Delivery Date</Label><Input type="date" required value={date} onChange={e => setDate(e.target.value)} /></div>
          <div><Label>Delivery Address</Label><Textarea required placeholder="House, road, area…" value={address} onChange={e => setAddress(e.target.value)} /></div>
          <div><Label>Additional Message / Special Instructions</Label><Textarea placeholder="Extra cheese, less spicy…" value={message} onChange={e => setMessage(e.target.value)} /></div>
          <p className="text-sm font-semibold">Total: {money(item.price * qty)} <span className="font-normal text-muted-foreground">(Demo Payment — pay the vendor on delivery; no online payment for customer orders.)</span></p>
          <Button type="submit" disabled={placing || mine || me?.role === "admin" || isPending} className="w-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white hover:opacity-90">
            {placing ? "Placing order…" : "Order Now"}
          </Button>
        </form>
      </div>
    </div>
  );
}
