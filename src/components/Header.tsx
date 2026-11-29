"use client";

import Link from "next/link";
import { ChevronDown, Menu, Search, ShoppingCart, UserRound, X } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="bg-[#12304A] text-white text-xs">
      <div className="container flex h-9 items-center justify-between">
        <span>Serving institutions and customers across Kenya</span>
        <div className="hidden gap-5 sm:flex"><Link href="/track">Track order</Link><Link href="/contact">Support</Link></div>
      </div>
    </div>
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container flex h-[76px] items-center justify-between">
        <Link href="/"><Logo /></Link>
        <nav className="hidden items-center gap-7 lg:flex text-[14px] font-bold text-slate-700">
          <Link href="/products">Shop <ChevronDown className="inline" size={14}/></Link>
          <Link href="/services">Services</Link>
          <Link href="/procurement">Institutional</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-1">
          <Link aria-label="Search" href="/products" className="grid h-10 w-10 place-items-center text-slate-700"><Search size={20}/></Link>
          <Link aria-label="Account" href="/account" className="hidden h-10 w-10 place-items-center text-slate-700 sm:grid"><UserRound size={20}/></Link>
          <Link aria-label="Shopping cart" href="/cart" className="relative grid h-10 w-10 place-items-center text-slate-700"><ShoppingCart size={20}/><span className="absolute right-0 top-0 grid h-4 w-4 place-items-center rounded-full bg-emerald-600 text-[9px] text-white">0</span></Link>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center lg:hidden">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {open && <nav className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden"><div className="container grid gap-4 font-bold"><Link href="/products">Shop</Link><Link href="/services">Services</Link><Link href="/procurement">Institutional Procurement</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div></nav>}
    </header>
  </>;
}
