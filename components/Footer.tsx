import Link from "next/link";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/15 text-white">
      {/* same fixed pizza photo as the section above — one continuous image */}
      <div className="absolute inset-0 bg-cover bg-center [background-attachment:fixed]" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1800&q=80)" }} />
      <span className="absolute inset-0 bg-[#101623]/85" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-3">
            <span className="rounded-2xl bg-[#FFF8EC] p-1.5 shadow-lg">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.svg" alt="PizzaHub logo" className="size-14" /></span>
            <span className="text-xl font-extrabold"><span className="text-[#FF5B3D]">Pizza</span><span className="text-[#2FBF71]">Hub</span></span>
          </p>
          <p className="mt-3 text-sm text-white/80">Hot &amp; fresh pizza from local shops, delivered fast to your doorstep.</p>
          <div className="mt-4 flex gap-3 items-center">
            <a aria-label="Facebook" href="https://facebook.com" target="_blank" rel="noreferrer" className="font-bold hover:text-[#F7941E]">f</a>
            <a aria-label="Instagram" href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#F7941E]"><Globe className="size-5" /></a>
            <a aria-label="YouTube" href="https://youtube.com" target="_blank" rel="noreferrer" className="font-bold hover:text-[#F7941E]">▶</a>
            <span aria-label="X" className="font-bold">𝕏</span>
          </div>
        </div>
        <div><h4 className="font-semibold mb-3">Explore</h4><ul className="space-y-2 text-sm text-white/80"><li><Link href="/" className="hover:text-[#F7941E]">Home</Link></li><li><Link href="/menu" className="hover:text-[#F7941E]">Browse Menu</Link></li><li><Link href="/sign-up" className="hover:text-[#F7941E]">Become a Vendor</Link></li></ul></div>
        <div><h4 className="font-semibold mb-3">Account</h4><ul className="space-y-2 text-sm text-white/80"><li><Link href="/sign-in" className="hover:text-[#F7941E]">Sign In</Link></li><li><Link href="/sign-up" className="hover:text-[#F7941E]">Sign Up</Link></li><li><Link href="/profile-settings" className="hover:text-[#F7941E]">Profile Settings</Link></li></ul></div>
        <div><h4 className="font-semibold mb-3">Contact</h4><ul className="space-y-2 text-sm text-white/80"><li className="flex gap-2"><Mail className="size-4 text-[#2FBF71]" /> hello@pizzahub.local</li><li className="flex gap-2"><Phone className="size-4 text-[#2FBF71]" /> +880 1000-000000</li><li className="flex gap-2"><MapPin className="size-4 text-[#2FBF71]" /> Dhaka, Bangladesh</li></ul></div>
      </div>
      <div className="relative border-t border-white/15 py-4 text-center text-xs text-white/70">© {new Date().getFullYear()} PizzaHub. All rights reserved.</div>
    </footer>
  );
}
