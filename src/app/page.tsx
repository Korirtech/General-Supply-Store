import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Boxes, Building2, ChevronRight, ClipboardCheck, Laptop, PackageCheck, ShieldCheck, ShoppingBag, Truck, Users } from "lucide-react";

const categories = [
  ["Office & Stationery", "Paper, files, cartridges and everyday office essentials", "bg-[#eaf3f8]", <ClipboardCheck key="a"/>],
  ["ICT & Accessories", "Computers, printers, networking and peripherals", "bg-[#edf4ef]", <Laptop key="b"/>],
  ["Cleaning & Hygiene", "Detergents, disinfectants, tissues and waste solutions", "bg-[#edf5f5]", <ShieldCheck key="c"/>],
  ["Furniture & Equipment", "Desks, chairs, cabinets and conference furniture", "bg-[#f3f0e9]", <Building2 key="d"/>],
  ["Safety Equipment", "Protective clothing, helmets, gloves and visibility gear", "bg-[#f2eee8]", <BadgeCheck key="e"/>],
  ["General Merchandise", "Packaging, tools and approved institutional goods", "bg-[#edf1f5]", <Boxes key="f"/>],
];

export default function Home() {
  return <>
    <Header />
    <main>
      <section className="relative overflow-hidden bg-[#12304A] text-white">
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85')", backgroundSize: "cover", backgroundPosition: "center" }}/>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#12304Af2_0%,#12304Ab8_58%,#12304A55_100%)]"/>
        <div className="container relative grid min-h-[520px] items-center py-16 lg:grid-cols-[680px_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-emerald-300"><span className="h-px w-9 bg-emerald-400"/> Kenya-based supply partner</div>
            <h1 className="max-w-[650px] font-serif text-5xl leading-[1.02] sm:text-6xl lg:text-[68px]">Your Trusted Partner in General Supplies and Procurement.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">Source, procure and distribute quality goods for offices, institutions and businesses with a dependable Kenyan supply partner.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/products" className="btn btn-primary">Shop Products <ArrowRight size={17}/></Link><Link href="/quotation" className="btn btn-outline">Request a Quotation</Link></div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white"><div className="container grid divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[[<BadgeCheck key="1"/>,"Quality-focused sourcing"],[<Truck key="2"/>,"Coordinated delivery"],[<Users key="3"/>,"Retail & institutional support"]].map(([icon,text]) => <div key={String(text)} className="flex items-center justify-center gap-3 py-5 text-sm font-bold text-slate-700">{icon}{text}</div>)}
      </div></section>

      <section className="bg-[#f5f7fa] py-20"><div className="container"><div className="mb-9 flex items-end justify-between"><div><p className="eyebrow">Product Categories</p><h2 className="section-title mt-3">Everything your operation needs</h2></div><Link href="/products" className="hidden items-center gap-2 text-sm font-bold text-emerald-700 sm:flex">View catalogue <ChevronRight size={16}/></Link></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map(([title,copy,tone,icon]) => <Link href="/products" key={String(title)} className="card group p-6 transition hover:-translate-y-1 hover:shadow-lg"><div className={`grid h-12 w-12 place-items-center rounded-md ${tone} text-[#12304A]`}>{icon}</div><h3 className="mt-5 text-lg font-black text-[#12304A]">{title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{copy}</p><div className="mt-4 flex items-center gap-1 text-sm font-bold text-emerald-700">Browse <ArrowRight size={15}/></div></Link>)}</div>
      </div></section>

      <section className="py-20"><div className="container grid gap-12 lg:grid-cols-2"><div className="relative min-h-[420px] overflow-hidden rounded-lg"><div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage:"url('https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1000&q=85)"}}/><div className="absolute bottom-5 left-5 rounded-md bg-white p-5 shadow-xl"><p className="text-xs font-bold text-emerald-700">B2B & BULK SUPPLY</p><p className="mt-1 font-serif text-xl text-[#12304A]">Built for recurring requirements</p></div></div>
        <div className="flex flex-col justify-center"><p className="eyebrow">Wholesale & Procurement</p><h2 className="section-title mt-3">Supply for every scale of operation</h2><p className="mt-5 leading-7 text-slate-600">From individual product purchases to multi-site institutional supply programmes, our procurement process is structured around your specifications, budget and delivery needs.</p><div className="mt-7 grid gap-4 sm:grid-cols-2"><div className="flex gap-3"><PackageCheck className="shrink-0 text-emerald-600"/><div><b>Bulk sourcing</b><p className="mt-1 text-sm text-slate-600">Products matched to approved specifications.</p></div></div><div className="flex gap-3"><ShoppingBag className="shrink-0 text-emerald-600"/><div><b>Flexible quotations</b><p className="mt-1 text-sm text-slate-600">Pricing built around your requirements.</p></div></div></div><div className="mt-8 flex gap-3"><Link href="/quotation" className="btn btn-navy">Request a quote</Link><Link href="/services" className="btn border-slate-300 text-[#12304A]">Explore services</Link></div></div>
      </div></section>

      <section className="bg-[#12304A] py-16 text-white"><div className="container grid gap-8 md:grid-cols-4">{[["01","Submit requirement","Share products, quantities or a BOQ."],["02","Receive review","Your request is checked by our supply team."],["03","Confirm quotation","Review pricing and delivery terms."],["04","Arrange delivery","Coordinate fulfilment and delivery status."]].map(([n,t,c])=> <div key={n} className="border-l border-white/20 pl-5"><span className="text-xs font-black text-emerald-300">{n}</span><h3 className="mt-3 font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{c}</p></div>)}</div></section>

      <section className="py-20"><div className="container"><p className="eyebrow text-center">Questions</p><h2 className="section-title mx-auto mt-3 max-w-xl text-center">Frequently asked questions</h2><div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">{[["Do you supply government and institutional clients?","Yes. The procurement portal supports RFQs, tenders, BOQs and purchase order submissions."],["Can I request products that are not listed?","Yes. Submit a quotation request with specifications and the sourcing team will review your requirement."],["How is delivery arranged?","Delivery options and charges are confirmed based on location, size and operational requirements."]].map(([q,a])=> <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between font-bold text-[#12304A]">{q}<ChevronRight className="transition group-open:rotate-90" size={18}/></summary><p className="mt-3 pr-8 text-sm leading-7 text-slate-600">{a}</p></details>)}</div></div></section>

      <section className="border-t border-slate-200 bg-[#f5f7fa] py-12"><div className="container flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left"><div><p className="eyebrow">Need a specific supply solution?</p><h2 className="mt-2 font-serif text-3xl text-[#12304A]">Let our team review your requirement.</h2></div><Link href="/quotation" className="btn btn-navy">Request a quotation <ArrowRight size={17}/></Link></div></section>
    </main>
    <Footer />
  </>;
}
