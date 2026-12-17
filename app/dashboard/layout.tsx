"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Pizza, LayoutDashboard, UtensilsCrossed, PlusCircle, ShoppingBag, Crown, Settings, Users, ShieldCheck, Receipt, Package, LogOut, Menu, X, Home } from "lucide-react";
import { toast } from "sonner";
import { signOut, useSession, roleHome } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import ThemeToggle from "@/components/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const NAV: Record<string, [string, string, any][]> = {
  customer: [
    ["Overview", "/dashboard/customer/overview", LayoutDashboard],
    ["My Orders", "/dashboard/customer/orders", ShoppingBag],
    ["Profile Settings", "/dashboard/customer/profile-settings", Settings],
  ],
  vendor: [
    ["Overview", "/dashboard/vendor/overview", LayoutDashboard],
    ["My Menu Items", "/dashboard/vendor/menu", UtensilsCrossed],
    ["Add Menu Item", "/dashboard/vendor/menu/new", PlusCircle],
    ["Customer Orders", "/dashboard/vendor/orders", ShoppingBag],
    ["Subscription", "/dashboard/vendor/premium", Crown],
    ["Profile Settings", "/dashboard/vendor/profile-settings", Settings],
  ],
  admin: [
    ["Overview", "/dashboard/admin/overview", LayoutDashboard],
    ["Manage Users", "/dashboard/admin/users", Users],
    ["Manage Menu Items", "/dashboard/admin/menu-items", ShieldCheck],
    ["Transactions", "/dashboard/admin/transactions", Receipt],
    ["All Orders", "/dashboard/admin/orders", Package],
    ["Profile Settings", "/dashboard/admin/profile-settings", Settings],
  ],
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter(); const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [me, setMe] = useState<any>(null); const [loading, setLoading] = useState(true); const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) { router.replace("/sign-in"); return; }
    apiFetch("/api/me").then(r => {
      setMe(r.data);
      const role = r.data.role || "customer";
      // Role guard: manual URL edits to another role's dashboard bounce to the correct one.
      const seg = pathname.split("/")[2];
      if (seg && seg !== role) router.replace(roleHome(role));
    }).catch(() => router.replace("/sign-in")).finally(() => setLoading(false));
  }, [session?.user, isPending, pathname, router]);

  if (loading || !me) return <div className="grid min-h-[60vh] place-items-center"><div className="animate-pulse text-center"><Pizza className="mx-auto size-10 text-red-600 animate-bounce" /><p className="mt-2 text-muted-foreground">Loading your dashboard…</p></div></div>;
  const role = me.role || "customer";
  const nav = NAV[role] || NAV.customer;
  const Sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-2 px-5 py-4 text-lg font-extrabold">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.svg" alt="PizzaHub logo" className="size-11" /><span><span className="text-[#E63A22]">Pizza</span><span className="text-[#06994C]">Hub</span></span></Link>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map(([label, href, Icon]) => (
          <Link key={href} href={href} onClick={() => setMobile(false)} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#FFF1D6] dark:hover:bg-zinc-800", pathname === href || pathname.startsWith(href + "/") ? "bg-[#E63A22] text-white hover:bg-[#E63A22]" : "")}>
            <Icon className="size-4" /> {label}
          </Link>
        ))}
        <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-red-50 dark:hover:bg-zinc-800"><Home className="size-4" /> Back to Home</Link>
      </nav>
      <div className="border-t p-4">
        <div className="flex items-center gap-2">
          {me.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={me.image} alt="" className="size-10 rounded-full object-cover" /> : <span className="grid size-10 place-items-center rounded-full bg-red-100 text-red-700 font-bold">{(me.name || "U")[0]}</span>}
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{me.name}</p><p className="truncate text-xs text-muted-foreground">{me.email}</p></div>
        </div>
        <div className="mt-2 flex gap-1"><Badge value={role} />{role === "vendor" && <Badge value={me.premium ? "premium" : "free"} />}</div>
        <button onClick={async () => { await signOut(); toast.success("Signed out"); router.push("/"); }} className="mt-3 flex items-center gap-2 text-sm text-red-600 hover:underline"><LogOut className="size-4" /> Logout</button>
      </div>
    </div>
  );
  const title = nav.find(([, h]) => pathname === h || pathname.startsWith(h + "/"))?.[0] || "Dashboard";
  return (
    <div className="flex min-h-svh bg-orange-50/60 dark:bg-zinc-950">
      <aside className="hidden lg:block w-72 shrink-0 border-r bg-card sticky top-0 h-svh">{Sidebar}</aside>
      {mobile && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-black/50" onClick={() => setMobile(false)} /><aside className="absolute left-0 top-0 h-full w-72 bg-card">{Sidebar}</aside></div>}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur">
          <button className="lg:hidden p-2" onClick={() => setMobile(true)} aria-label="Open sidebar"><Menu /></button>
          <h1 className="text-lg font-bold capitalize">{role} Dashboard — {title}</h1>
          <span className="ml-auto hidden sm:block"><ThemeToggle /></span>
          <button className="lg:hidden" onClick={() => setMobile(false)} hidden />
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
