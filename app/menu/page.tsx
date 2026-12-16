"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { apiFetch, CATEGORIES } from "@/lib/api";
import MenuCard from "@/components/MenuCard";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SkeletonCard, EmptyState } from "@/components/ui/badge";

function Browse() {
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState(""); const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1); const [totalPages, setTotalPages] = useState(1);
  const [items, setItems] = useState<any[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    queueMicrotask(() => { setItems(null); setError(""); });
    const q = new URLSearchParams({ page: String(page), limit: "12" });
    if (search) q.set("search", search);
    if (category) q.set("category", category);
    if (location) q.set("location", location);
    if (sort) q.set("sort", sort);
    if (minPrice) q.set("minPrice", minPrice);
    if (maxPrice) q.set("maxPrice", maxPrice);
    apiFetch(`/api/menu/public?${q}`).then(r => { setItems(r.data); setTotalPages(r.totalPages || 1); }).catch(e => { setError(e.message); setItems([]); });
  }, [search, category, location, sort, minPrice, maxPrice, page]);

  const resetPage = (fn: (v: string) => void) => (v: string) => { fn(v); setPage(1); };
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Browse Menu</h1>
      <p className="text-muted-foreground mt-1">Approved pizzas, sides and desserts from local vendors.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
        <div className="relative lg:col-span-2"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input className="pl-9" placeholder="Search by name…" value={search} onChange={e => resetPage(setSearch)(e.target.value)} /></div>
        <Select value={category} onChange={e => resetPage(setCategory)(e.target.value)}><option value="">All Categories</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</Select>
        <Input placeholder="Location (area / city)" value={location} onChange={e => resetPage(setLocation)(e.target.value)} />
        <Select value={sort} onChange={e => resetPage(setSort)(e.target.value)}>
          <option value="newest">Newest first</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option>
        </Select>
        <div className="flex gap-2"><Input type="number" placeholder="Min $" value={minPrice} onChange={e => resetPage(setMinPrice)(e.target.value)} /><Input type="number" placeholder="Max $" value={maxPrice} onChange={e => resetPage(setMaxPrice)(e.target.value)} /></div>
      </div>
      {error && <p className="mt-6 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-200 p-3 text-sm">{error}</p>}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items === null ? [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
          : items.length === 0 ? <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4"><EmptyState title="No items found" message="Try a different search, category or location." /></div>
          : items.map(it => <MenuCard key={it._id} item={it} />)}
      </div>
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
          <span className="text-sm">Page {page} of {totalPages}</span>
          <Button variant="outline" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      )}
    </div>
  );
}
export default function BrowsePage() { return <Suspense fallback={<div className="p-10 text-center">Loading menu…</div>}><Browse /></Suspense>; }
