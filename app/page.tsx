"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Pizza, Bike, ShieldCheck, Clock, Star, ChevronRight } from "lucide-react";
import { apiFetch, CATEGORIES } from "@/lib/api";
import MenuCard from "@/components/MenuCard";
import { SkeletonCard, EmptyState } from "@/components/ui/badge";

const catImgs: Record<string, string> = {
  "Classic Pizzas": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
  "Vegetarian Pizzas": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
  "Meat Lovers": "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80",
  "Specialty / Gourmet Pizzas": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
  "Sides & Appetizers": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
  "Beverages & Desserts": "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",
};

export default function Home() {
  const [items, setItems] = useState<any[] | null>(null);
  useEffect(() => { apiFetch("/api/menu/featured").then(r => setItems(r.data)).catch(() => setItems([])); }, []);
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1B1E24] text-white">
        {/* cropped pizza plates at the edges, like a dark bistro banner */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80" alt="" className="absolute -left-40 top-1/2 hidden size-[430px] -translate-y-1/2 rounded-full object-cover opacity-90 shadow-2xl md:block" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80" alt="" className="absolute -right-40 top-1/2 hidden size-[430px] -translate-y-1/2 rounded-full object-cover opacity-90 shadow-2xl md:block" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center md:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="PizzaHub" className="mx-auto mb-5 size-28 rounded-2xl shadow-xl ring-4 ring-white/20" />
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight md:text-6xl">Hot &amp; Fresh Pizza Delivered to Your Door</h1>
            <p className="mx-auto mt-4 max-w-xl text-white/75">Discover local pizza shops, browse their menus, and order your favourites — classic, veggie, meat lovers and gourmet specials.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/menu" className="rounded-full bg-[#E63A22] px-7 py-3 font-semibold text-white shadow-lg shadow-red-900/40 transition hover:bg-[#C92E18] hover:-translate-y-0.5">Explore Pizza Menu</Link>
              <Link href="/sign-up" className="rounded-full border-2 border-[#2FBF71] px-7 py-3 font-semibold text-[#2FBF71] transition hover:bg-[#2FBF71] hover:text-[#101623]">Open a Restaurant</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <div><h2 className="text-3xl font-extrabold">Featured Menu Items</h2><p className="text-muted-foreground mt-1">Approved by PizzaHub, loved by customers. Premium vendors get featured placement.</p></div>
          <Link href="/menu" className="hidden sm:inline-flex items-center gap-1 font-semibold text-red-600">View all <ChevronRight className="size-4" /></Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items === null ? [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
            : items.length === 0 ? <div className="sm:col-span-2 lg:col-span-3"><EmptyState title="No featured items yet" message="New approved pizzas will appear here soon." /></div>
            : items.map((it, i) => <motion.div key={it._id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}><MenuCard item={it} /></motion.div>)}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-[#FFF1D6] dark:bg-zinc-900 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-extrabold">Pizza Categories</h2><p className="text-muted-foreground mt-1">Explore by craving.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map(c => (
              <Link key={c} href={`/menu?category=${encodeURIComponent(c)}`} className="group relative overflow-hidden rounded-2xl h-44">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={catImgs[c]} alt={c} className="h-full w-full object-cover transition group-hover:scale-105" loading="lazy" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-4 left-4 text-xl font-bold text-white">{c}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why + How */}
      <section className="mx-auto max-w-7xl px-4 py-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold">Why Choose PizzaHub?</h2>
          <div className="mt-6 space-y-4">
            {[[Bike, "Fast local delivery", "Orders go straight to nearby shops with clear status tracking."], [ShieldCheck, "Admin-reviewed menus", "Every item is approved before it reaches customers."], [Clock, "Order in minutes", "Search, filter, pick a date, and place your order instantly."], [Star, "Premium shops highlighted", "Featured vendors and badges help you find top-rated kitchens."]].map(([Icon, t, d]: any) => (
              <div key={t} className="flex gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-red-100 text-red-700 dark:bg-red-900/40"><Icon className="size-5" /></span><div><p className="font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div></div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-extrabold">How PizzaHub Works</h2>
          <ol className="mt-6 space-y-4">
            {[["Browse & search", "Filter by category, location and price on the Browse Menu page."], ["Sign in & order", "Pick a delivery date and address, add a note for the kitchen."], ["Vendor accepts", "The shop accepts or rejects your order in real time."], ["Track in dashboard", "Follow status changes from your Customer Dashboard."]].map(([t, d], i) => (
              <li key={t} className="flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#E63A22] to-[#F7941E] font-bold text-white">{i + 1}</span><div><p className="font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div></li>
            ))}
          </ol>
          <Link href="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] px-6 py-3 font-semibold text-white"><Pizza className="size-4" /> Order Now</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden bg-cover bg-center text-white py-14 [background-attachment:fixed]" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1800&q=80)" }}>
        <span className="absolute inset-0 bg-[#101623]/85" />
        <div className="relative mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-extrabold">Pizza Lovers Say</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[["“The Margherita arrived piping hot. Tracking the order status was so easy.”", "— Nusrat, Dhanmondi"], ["“As a vendor, approvals keep my menu clean and orders come straight to my dashboard.”", "— Demo Slice House"], ["“Filters by location and price make weeknight pizza a two-minute decision.”", "— Arif, Uttara"]].map(([q, a]) => (
              <figure key={a} className="rounded-2xl bg-white/10 backdrop-blur p-6 transition hover:-translate-y-1 hover:bg-white/15"><blockquote>{q}</blockquote><figcaption className="mt-3 text-sm text-amber-200/90">{a}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
