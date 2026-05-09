"use client";

import React from "react";
import { FlipEngine } from "@/components/magazine/FlipEngine";
import { 
  CoverPage, 
  IndexPage, 
  VisualSpread, 
  EditorialPage 
} from "@/components/magazine/PageTemplates";
import { X, Maximize2, Volume2, Share2 } from "lucide-react";
import Link from "next/link";

const pages = [
  { id: 1, content: <CoverPage /> },
  { id: 2, content: <IndexPage /> },
  { id: 3, content: <EditorialPage text="This issue is about the resilience of culture in the digital age, and how we're redefining our own narrative." /> },
  { id: 4, content: <VisualSpread image="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1200" title="SONIC VORTEX" /> },
  { id: 5, content: <EditorialPage text="Nairobi is breathing. We are just here to capture the pulse." /> },
  { id: 6, content: <VisualSpread image="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000" title="XENIA" /> },
];

export default function MagazineView() {
  return (
    <main className="fixed inset-0 bg-[#050505] z-[200] flex flex-col overflow-hidden">
      {/* Immersive Header */}
      <header className="h-20 flex items-center justify-between px-10 border-b border-white/5 glass z-[210]">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-white/40 hover:text-brand-orange transition-colors">
            <X size={24} />
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange">Collectible Issue</span>
            <h2 className="text-sm font-editorial font-black uppercase">The Underground Edition — 024</h2>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-white/40 hover:text-white transition-colors"><Share2 size={18} /></button>
          <button className="text-white/40 hover:text-white transition-colors"><Volume2 size={20} /></button>
          <button className="text-white/40 hover:text-white transition-colors"><Maximize2 size={20} /></button>
        </div>
      </header>

      {/* Main Flip Engine View */}
      <div className="flex-1 relative">
        <FlipEngine pages={pages} />
      </div>

      {/* Background Noise Layer */}
      <div className="fixed inset-0 bg-noise pointer-events-none opacity-[0.03] z-[205]" />
    </main>
  );
}
