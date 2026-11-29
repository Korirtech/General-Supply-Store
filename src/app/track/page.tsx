import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Search } from "lucide-react";

export default function TrackPage() {
  return <><Header /><main className="bg-[#f5f7fa] py-20"><div className="container"><div className="mx-auto max-w-xl"><h1 className="font-serif text-4xl text-[#12304A]">Track your order</h1><p className="mt-3 text-slate-600">Enter an order reference and the phone number used at checkout.</p><form className="card mt-7 p-6"><label className="grid gap-2 text-sm font-bold">Order reference<input className="h-12 rounded border border-slate-300 px-3 font-normal" placeholder="e.g. TGS-000000"/></label><label className="mt-4 grid gap-2 text-sm font-bold">Verification phone<input type="tel" className="h-12 rounded border border-slate-300 px-3 font-normal"/></label><button className="btn btn-navy mt-5 w-full"><Search size={17}/> Track order</button></form></div></div></main><Footer /></>;
}
