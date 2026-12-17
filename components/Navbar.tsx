"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Pizza, ChevronDown, LayoutDashboard, Settings, LogOut, Menu, X } from "lucide-react";
import { signOut, useSession, roleHome } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import ThemeToggle from "./ThemeToggle";
import { toast } from "sonner";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const [me, setMe] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Fresh role/premium/blocked from Express (source of truth), refreshes on route change.
  useEffect(() => {
    if (!session?.user) { queueMicrotask(() => setMe(null)); return; }
    apiFetch("/api/me").then(r => setMe(r.data)).catch(() => setMe(session.user));
  }, [session?.user, pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);

  if (pathname?.startsWith("/dashboard")) return null;
  const user: any = me || session?.user;
  const role = user?.role || "customer";

  async function logout() {
    await signOut();
    toast.success("Signed out");
    router.push("/"); router.refresh();
  }
  const linkCls = "text-sm font-medium hover:text-red-600 dark:hover:text-orange-400";
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 gap-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="PizzaHub logo" className="size-11" />
          <span><span className="text-[#E63A22]">Pizza</span><span className="text-[#06994C]">Hub</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link className={linkCls} href="/">Home</Link>
          <Link className={linkCls} href="/menu">Browse Menu</Link>
          {user && <Link className={linkCls} href={roleHome(role)}>Dashboard</Link>}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          {!user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link className={linkCls} href="/sign-in">Sign In</Link>
              <Link href="/sign-up" className="inline-flex h-9 items-center rounded-lg bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] px-4 text-sm font-medium text-white hover:opacity-90">Sign Up</Link>
            </div>
          ) : (
            <div className="relative" ref={ref}>
              <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full p-1 hover:bg-muted">
                {user.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={user.image} alt="" className="size-8 rounded-full object-cover" /> : <span className="grid size-8 place-items-center rounded-full bg-red-100 text-red-700 font-bold">{(user.name || "U")[0]}</span>}
                <span className="hidden sm:block text-sm font-medium max-w-28 truncate">{user.name}</span>
                <ChevronDown className="size-4" />
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border bg-popover p-2 shadow-lg z-50">
                  <div className="px-2 py-1.5 border-b mb-1"><p className="text-sm font-semibold truncate">{user.name}</p><p className="text-xs text-muted-foreground truncate">{user.email}</p><p className="text-xs capitalize text-red-600">{role}{user.premium ? " • Premium" : ""}</p></div>
                  <Link href={roleHome(role)} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted"><LayoutDashboard className="size-4" /> Dashboard</Link>
                  <Link href="/profile-settings" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted"><Settings className="size-4" /> Profile Settings</Link>
                  <button onClick={logout} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted text-red-600"><LogOut className="size-4" /> Logout</button>
                </div>
              )}
            </div>
          )}
          <button className="md:hidden p-2" onClick={() => setMobile(!mobile)} aria-label="Menu">{mobile ? <X /> : <Menu />}</button>
        </div>
      </div>
      {mobile && (
        <nav className="md:hidden border-t px-4 py-3 flex flex-col gap-2">
          <Link href="/">Home</Link><Link href="/menu">Browse Menu</Link>
          {user ? <><Link href={roleHome(role)}>Dashboard</Link><Link href="/profile-settings">Profile Settings</Link><button className="text-left text-red-600" onClick={logout}>Logout</button></> : <><Link href="/sign-in">Sign In</Link><Link href="/sign-up">Sign Up</Link></>}
        </nav>
      )}
    </header>
  );
}
