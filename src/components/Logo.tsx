import { Boxes } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2" aria-label="Trading and General Supplies Limited">
      <div className="grid h-10 w-10 place-items-center rounded-md bg-emerald-600 text-white">
        <Boxes size={23} strokeWidth={2.2} />
      </div>
      <div className="leading-tight">
        <div className={`text-[15px] font-black ${light ? "text-white" : "text-[#12304A]"}`}>TRADING &amp; GENERAL</div>
        <div className={`text-[10px] font-bold tracking-[.18em] ${light ? "text-slate-300" : "text-slate-500"}`}>SUPPLIES LIMITED</div>
      </div>
    </div>
  );
}
