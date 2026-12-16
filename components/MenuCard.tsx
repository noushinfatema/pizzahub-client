"use client";
import Link from "next/link";
import { MapPin, Store } from "lucide-react";
import { money } from "@/lib/api";
import { Badge } from "@/components/ui/badge";

export default function MenuCard({ item }: { item: any }) {
  const img = item.images?.[0] || item.image || "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80";
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-lg hover:-translate-y-0.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={item.itemName} className="aspect-[4/3] w-full object-cover" loading="lazy" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold leading-tight">{item.itemName}</h3>
          <span className="font-extrabold text-red-600 dark:text-orange-400 whitespace-nowrap">{money(item.price)}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Badge value={item.category} />
          {item.vendor?.premium && <Badge value="premium" />}
        </div>
        <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="size-3.5" /> {item.location || "—"}</p>
        <p className="text-xs text-muted-foreground flex items-center gap-1"><Store className="size-3.5" /> {item.vendor?.businessName || item.vendor?.name || "PizzaHub Vendor"}</p>
        <p className="line-clamp-2 text-sm text-muted-foreground flex-1">{item.description}</p>
        <Link href={`/menu/${item._id}`} className="mt-2 inline-flex h-9 w-full items-center justify-center rounded-lg bg-gradient-to-r from-red-600 to-orange-500 text-sm font-medium text-white hover:opacity-90">View Details</Link>
      </div>
    </article>
  );
}
