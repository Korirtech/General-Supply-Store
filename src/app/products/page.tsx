import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Filter, Search, SlidersHorizontal } from "lucide-react";

const products = [
  ["A4 Multipurpose Copy Paper", "KSh 850 / 5 reams", "Office & Stationery", "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=700&q=80"],
  ["HP LaserJet Business Printer", "Request a Quote", "ICT Equipment", "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80"],
  ["Ergonomic Office Chair", "Request a Quote", "Furniture", "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=700&q=80"],
  ["Antibacterial Surface Sanitizer", "KSh 1,250 / 5 litres", "Cleaning & Hygiene", "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=700&q=80"],
];

export default function ProductsPage() {
  return <><Header /><main className="bg-[#f5f7fa] min-h-[700px]"><div className="container py-10"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Catalogue</p><h1 className="mt-2 font-serif text-4xl text-[#12304A]">Shop supplies</h1></div><span className="rounded bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Development preview catalogue</span></div>
    <div className="mt-8 grid gap-4 lg:grid-cols-[220px_1fr]"><aside className="card h-fit p-5"><h2 className="flex items-center gap-2 font-bold"><SlidersHorizontal size={17}/> Filters</h2><div className="mt-5 grid gap-3 text-sm"><label className="flex items-center gap-2"><input type="checkbox"/> Office supplies</label><label className="flex items-center gap-2"><input type="checkbox"/> ICT equipment</label><label className="flex items-center gap-2"><input type="checkbox"/> Cleaning & hygiene</label><label className="flex items-center gap-2"><input type="checkbox"/> Furniture</label></aside>
      <div><div className="mb-5 flex gap-2"><div className="flex h-11 flex-1 items-center gap-2 rounded-md border border-slate-200 bg-white px-3"><Search size={18} className="text-slate-400"/><input aria-label="Search products" className="w-full outline-none" placeholder="Search products or SKU"/></div><button className="btn border border-slate-200 bg-white"><Filter size={17}/> <span className="hidden sm:inline">Newest</span></button></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{products.map(([name,price,category,image]) => <article key={name} className="card overflow-hidden"><div className="h-52 bg-cover bg-center" style={{backgroundImage:`url('${image}')`}}/><div className="p-5"><p className="text-xs font-bold uppercase text-emerald-700">{category}</p><h2 className="mt-2 min-h-12 font-bold text-[#12304A]">{name}</h2><p className="mt-3 text-sm font-bold">{price}</p><button className="btn btn-navy mt-4 w-full">{price.startsWith("KSh") ? "Add to cart" : "Request a quote"}</button></div></article>)}</div></div>
    </div></div></main><Footer /></>;
}
