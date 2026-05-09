import React from "react";
import { cn } from "@/lib/utils";

export function CoverPage() {
  return (
    <div className="h-full w-full relative flex flex-col items-center justify-center p-12 overflow-hidden bg-black text-white">
      <img 
        src="https://images.unsplash.com/photo-1514525253344-f85630675865?q=80&w=1000&auto=format&fit=crop" 
        alt="Cover"
        className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      
      <div className="relative z-10 text-center mt-auto mb-20">
        <span className="text-[10px] font-black uppercase tracking-[1em] text-brand-orange mb-8 block">Issue No. 024</span>
        <h1 className="text-7xl font-editorial font-black leading-[0.8] tracking-tighter mb-10">
          CULTURE <br /> IN <br /> MOTION
        </h1>
        <div className="flex flex-col gap-2">
          <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">FEATURING</span>
          <span className="text-white text-xs font-black uppercase tracking-widest">Xenia Manasseh • Blinky Bill</span>
        </div>
      </div>
    </div>
  );
}

export function IndexPage() {
  return (
    <div className="p-16 h-full flex flex-col bg-[#fcfcfc] text-black">
      <h2 className="text-4xl font-editorial font-black uppercase tracking-tighter mb-12">The Index</h2>
      <div className="space-y-8 flex-1">
        {[
          { num: "04", title: "Sonic Landscapes", sub: "The heartbeat of Nairobi" },
          { num: "12", title: "Xenia Manasseh", sub: "In conversation" },
          { num: "24", title: "Streetwear Diary", sub: "Brutalist fashion" },
        ].map((item) => (
          <div key={item.num} className="flex items-start gap-6 border-b border-black/5 pb-6">
            <span className="text-2xl font-editorial font-black text-brand-orange">{item.num}</span>
            <div>
              <h4 className="text-lg font-black uppercase tracking-tight">{item.title}</h4>
              <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 mt-1">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-10 border-t border-black/5">
        <p className="text-[10px] text-black/40 leading-relaxed font-bold uppercase tracking-widest">
          HOT & POP — DIGITAL ARTIFACT 2025
        </p>
      </div>
    </div>
  );
}

export function VisualSpread({ image, title }: { image: string, title: string }) {
  return (
    <div className="h-full w-full relative bg-black text-white">
      <img src={image} alt={title} className="w-full h-full object-cover grayscale" />
      <div className="absolute top-12 left-12">
        <h3 className="text-6xl font-editorial font-black mix-blend-difference">{title}</h3>
      </div>
    </div>
  );
}

export function EditorialPage({ text }: { text: string }) {
  return (
    <div className="p-16 h-full flex flex-col justify-center bg-white text-black">
      <p className="text-xl text-black/80 leading-relaxed font-medium italic">
        "{text}"
      </p>
    </div>
  );
}
