import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return <footer className="bg-[#0d2639] text-slate-300">
    <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div><Logo light /><p className="mt-5 max-w-xs text-sm leading-6">Reliable sourcing and supply for businesses, institutions and households across Kenya.</p></div>
      <div><h3 className="mb-4 font-bold text-white">Shop</h3><div className="grid gap-3 text-sm"><Link href="/products">Office Supplies</Link><Link href="/products">ICT Equipment</Link><Link href="/products">Cleaning & Hygiene</Link><Link href="/products">Furniture</Link></div></div>
      <div><h3 className="mb-4 font-bold text-white">Company</h3><div className="grid gap-3 text-sm"><Link href="/about">About Us</Link><Link href="/services">Our Services</Link><Link href="/procurement">Procurement</Link><Link href="/track">Track Order</Link></div></div>
      <div><h3 className="mb-4 font-bold text-white">Contact</h3><div className="grid gap-3 text-sm"><span className="flex gap-2"><MapPin size={16}/> Bomet County, Kenya</span><span className="flex gap-2"><Phone size={16}/> Telephone: To be confirmed</span><span className="flex gap-2"><Mail size={16}/> Email: To be confirmed</span></div></div>
    </div>
    <div className="border-t border-white/10"><div className="container flex flex-col gap-3 py-5 text-xs sm:flex-row sm:justify-between"><span>© 2026 Trading and General Supplies Limited</span><div className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/returns">Returns</Link></div></div></div>
  </footer>;
}
