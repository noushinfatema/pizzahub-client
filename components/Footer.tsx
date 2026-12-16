import Link from "next/link";
import { Pizza, Mail, Phone, MapPin, Globe } from "lucide-react";
export default function Footer() {
  return (
    <footer className="border-t bg-red-950 text-red-50 dark:bg-zinc-950 mt-auto">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 text-xl font-extrabold"><span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-red-600 to-orange-500 text-white"><Pizza className="size-5" /></span>PizzaHub</p>
          <p className="mt-3 text-sm text-red-100/80">Hot &amp; fresh pizza from local shops, delivered fast to your doorstep.</p>
          <div className="mt-4 flex gap-3">
            <a aria-label="Facebook" href="https://facebook.com" target="_blank" rel="noreferrer" className="font-bold">f</a>
            <a aria-label="Instagram" href="https://instagram.com" target="_blank" rel="noreferrer"><Globe className="size-5" /></a>
            <a aria-label="YouTube" href="https://youtube.com" target="_blank" rel="noreferrer" className="font-bold">▶</a>
            <span aria-label="X" className="font-bold">𝕏</span>
          </div>
        </div>
        <div><h4 className="font-semibold mb-3">Explore</h4><ul className="space-y-2 text-sm text-red-100/80"><li><Link href="/">Home</Link></li><li><Link href="/menu">Browse Menu</Link></li><li><Link href="/sign-up">Become a Vendor</Link></li></ul></div>
        <div><h4 className="font-semibold mb-3">Account</h4><ul className="space-y-2 text-sm text-red-100/80"><li><Link href="/sign-in">Sign In</Link></li><li><Link href="/sign-up">Sign Up</Link></li><li><Link href="/profile-settings">Profile Settings</Link></li></ul></div>
        <div><h4 className="font-semibold mb-3">Contact</h4><ul className="space-y-2 text-sm text-red-100/80"><li className="flex gap-2"><Mail className="size-4" /> hello@pizzahub.local</li><li className="flex gap-2"><Phone className="size-4" /> +880 1000-000000</li><li className="flex gap-2"><MapPin className="size-4" /> Dhaka, Bangladesh</li></ul></div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-red-100/70">© {new Date().getFullYear()} PizzaHub. All rights reserved.</div>
    </footer>
  );
}
