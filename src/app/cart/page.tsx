import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function CartPage() {
  return <><Header /><main className="bg-[#f5f7fa] py-16"><div className="container"><div className="card mx-auto max-w-xl p-8 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-slate-100 text-slate-500"><ShoppingBag/></div><h1 className="mt-5 font-serif text-3xl text-[#12304A]">Your cart is empty</h1><p className="mt-3 text-sm text-slate-600">Browse the catalogue or request a quotation for bulk requirements.</p><div className="mt-6 flex justify-center gap-3"><Link href="/products" className="btn btn-navy">Browse products</Link><Link href="/quotation" className="btn border-slate-300">Request quote</Link></div></div></div></main><Footer /></>;
}
