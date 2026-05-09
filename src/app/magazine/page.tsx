"use client";

import React, { useRef, useState, useCallback } from "react";
import HTMLFlipBook from "react-pageflip";
import { ArrowLeft, ArrowRight, X, Maximize2, Volume2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// --- Magazine Page Component ---
const Page = React.forwardRef<HTMLDivElement, { number: number; children: React.ReactNode; className?: string }>(
  (props, ref) => {
    return (
      <div className={cn("bg-white text-black overflow-hidden relative shadow-2xl", props.className)} ref={ref} data-density="hard">
        <div className="h-full w-full flex flex-col">
          {props.children}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-[0.3em] opacity-20">
            HOT & POP — ISSUE 024 — PAGE {props.number}
          </div>
        </div>
      </div>
    );
  }
);
Page.displayName = "Page";

export default function MagazinePage() {
  const flipBookRef = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const onPage = useCallback((e: any) => {
    setCurrentPage(e.data);
  }, []);

  return (
    <main className="fixed inset-0 bg-[#0A0A0A] z-[200] flex flex-col overflow-hidden select-none">
      {/* Magazine UI Header */}
      <header className="h-20 flex items-center justify-between px-10 border-b border-white/5 glass z-[210]">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-white/40 hover:text-white transition-colors">
            <X size={24} />
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange">Digital Issue</span>
            <h2 className="text-sm font-editorial font-black uppercase">The Underground Edition</h2>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-white/40 hover:text-white transition-colors"><Volume2 size={20} /></button>
          <button className="text-white/40 hover:text-white transition-colors"><Maximize2 size={20} /></button>
          <div className="px-4 py-2 bg-white/5 rounded-full text-[10px] font-black uppercase tracking-widest text-white/60">
            {currentPage + 1} / 8
          </div>
        </div>
      </header>

      {/* Magazine Flip Container */}
      <div className="flex-1 flex items-center justify-center p-10 bg-[radial-gradient(circle_at_center,_#111_0%,_#000_100%)]">
        <div className="relative shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]">
          {/* @ts-ignore */}
          <HTMLFlipBook
            width={550}
            height={733}
            size="stretch"
            minWidth={315}
            maxWidth={1000}
            minHeight={420}
            maxHeight={1350}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={true}
            onFlip={onPage}
            className="magazine-flipbook"
            ref={flipBookRef}
          >
            {/* Page 1: Cover */}
            <Page number={1} className="bg-black">
              <div className="h-full w-full relative flex flex-col items-center justify-center p-12 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1514525253344-f85630675865?q=80&w=1000&auto=format&fit=crop" 
                  alt="Cover"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                <div className="relative z-10 text-center mt-auto mb-20">
                  <span className="text-[10px] font-black uppercase tracking-[1em] text-brand-orange mb-8 block">Issue No. 024</span>
                  <h1 className="text-7xl md:text-8xl font-editorial font-black leading-[0.8] tracking-tighter text-white mb-10">
                    CULTURE <br /> IN <br /> MOTION
                  </h1>
                  <div className="flex flex-col gap-2">
                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">FEATURING</span>
                    <span className="text-white text-xs font-black uppercase tracking-widest">Xenia Manasseh • Blinky Bill • Labdi</span>
                  </div>
                </div>
              </div>
            </Page>

            {/* Page 2: Index / Introduction */}
            <Page number={2} className="bg-[#f5f5f5]">
              <div className="p-16 h-full flex flex-col">
                <h2 className="text-4xl font-editorial font-black uppercase tracking-tighter mb-12">The Index</h2>
                <div className="space-y-10 flex-1">
                  {[
                    { num: "04", title: "Sonic Landscapes", sub: "The heartbeat of Nairobi" },
                    { num: "12", title: "Xenia Manasseh", sub: "In conversation with the soul" },
                    { num: "24", title: "Streetwear Diary", sub: "Brutalist fashion movements" },
                    { num: "38", title: "Future Sounds", sub: "Afro-electronica rising" },
                  ].map((item) => (
                    <div key={item.num} className="flex items-start gap-6 group cursor-pointer border-b border-black/5 pb-6">
                      <span className="text-2xl font-editorial font-black text-brand-orange">{item.num}</span>
                      <div>
                        <h4 className="text-lg font-black uppercase tracking-tight group-hover:translate-x-2 transition-transform">{item.title}</h4>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 mt-1">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-auto pt-10 border-t border-black/5">
                  <p className="text-[10px] text-black/40 leading-relaxed font-bold uppercase tracking-widest">
                    A digital artifact capturing the pulse of the East African creative revolution.
                  </p>
                </div>
              </div>
            </Page>

            {/* Page 3: Editorial Message */}
            <Page number={3} className="bg-white">
              <div className="p-16 h-full flex flex-col justify-center">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange mb-6">Editors Note</span>
                <p className="text-3xl font-editorial font-medium italic leading-relaxed text-black/80">
                  "This issue is about more than just music. It's about the resilience of culture in the digital age, and how we're redefining our own narrative."
                </p>
                <div className="mt-12">
                  <span className="text-sm font-black uppercase tracking-widest">— Kelvin M., Chief Editor</span>
                </div>
              </div>
            </Page>

            {/* Page 4: Big Image Spread */}
            <Page number={4} className="bg-black">
              <div className="h-full w-full relative">
                <img 
                  src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1200&auto=format&fit=crop" 
                  alt="Feature"
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute top-12 left-12">
                  <h3 className="text-6xl font-editorial font-black text-white mix-blend-difference">SONIC <br /> VORTEX</h3>
                </div>
              </div>
            </Page>

             {/* Page 5: Text Spread */}
             <Page number={5} className="bg-black">
              <div className="p-16 h-full flex flex-col justify-center bg-[#111]">
                <div className="prose prose-invert">
                   <p className="text-xl text-white/60 leading-relaxed font-medium">
                    The streets are no longer silent. From the vibrant markets of Kariakor to the high-rise windows of Upperhill, a new rhythm is being composed. It is a sound that rejects the mainstream, opting instead for the granular, the raw, and the experimental. 
                  </p>
                  <p className="text-xl text-white/60 leading-relaxed font-medium mt-8">
                    In this edition, we explore the intersection of modular synthesis and traditional Kenyan polyrhythms—a collision that is creating some of the most exciting music on the continent today.
                  </p>
                </div>
              </div>
            </Page>

            {/* Page 6-7: Artist Spotlight */}
            <Page number={6} className="bg-white">
              <div className="h-full flex flex-col">
                <div className="flex-1 p-16 flex flex-col justify-end">
                   <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange mb-6">Artist Spotlight</span>
                   <h2 className="text-7xl font-editorial font-black leading-none mb-10 text-black uppercase">XENIA</h2>
                   <p className="text-sm text-black/60 leading-relaxed font-medium uppercase tracking-widest">
                    How the Nairobi-born singer is taking the global R&B scene by storm, one soul-stirring track at a time.
                   </p>
                </div>
              </div>
            </Page>
            <Page number={7} className="bg-white">
               <div className="h-full w-full">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop" 
                    alt="Xenia"
                    className="w-full h-full object-cover"
                  />
               </div>
            </Page>

            {/* Page 8: Back Cover */}
            <Page number={8} className="bg-black">
               <div className="h-full w-full flex flex-col items-center justify-center p-12 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-noise opacity-10" />
                  <div className="relative z-10">
                    <span className="font-editorial text-4xl font-black tracking-tighter text-white mb-4 block">
                      HOT <span className="text-brand-orange">&</span> POP
                    </span>
                    <p className="text-[10px] text-white/30 uppercase tracking-[0.5em] font-bold">
                      THE FUTURE OF CULTURE
                    </p>
                    <div className="mt-20 pt-20 border-t border-white/5">
                      <p className="text-[8px] text-white/20 uppercase tracking-widest">
                        Available at hotandpop.com <br /> 
                        Nairobi • London • Johannesburg
                      </p>
                    </div>
                  </div>
               </div>
            </Page>

          </HTMLFlipBook>
        </div>
      </div>

      {/* Magazine Footer / Controls */}
      <footer className="h-24 glass border-t border-white/5 flex items-center justify-center px-10 z-[210]">
        <div className="flex items-center gap-12">
          <button 
            onClick={() => flipBookRef.current?.pageFlip().flipPrev()}
            className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" /> Previous
          </button>
          
          {/* Progress Markers */}
          <div className="flex gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div 
                key={i} 
                onClick={() => flipBookRef.current?.pageFlip().turnToPage(i)}
                className={cn(
                  "w-10 h-1 rounded-full cursor-pointer transition-all duration-500",
                  currentPage === i ? "bg-brand-orange" : "bg-white/10 hover:bg-white/20"
                )} 
              />
            ))}
          </div>

          <button 
             onClick={() => flipBookRef.current?.pageFlip().flipNext()}
             className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all group"
          >
            Next <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </footer>

      <style jsx global>{`
        .magazine-flipbook {
          box-shadow: 0 0 50px rgba(0,0,0,0.5);
        }
        .page-content {
          box-shadow: inset 0 0 30px rgba(0,0,0,0.05);
        }
      `}</style>
    </main>
  );
}
