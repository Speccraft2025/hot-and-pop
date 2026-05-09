import React from "react";
import { Navbar } from "@/components/shared/Navbar";
import { MusicPlayer } from "@/components/music/MusicPlayer";
import { ArrowRight, Play, Mic2, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
        {/* Background Image / Video Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black z-10" />
          <img 
            src="https://images.unsplash.com/photo-1514525253344-f85630675865?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background"
            className="w-full h-full object-cover scale-110 opacity-60 grayscale"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Link href="/artists/xenia-manasseh" className="px-3 py-1 bg-brand-orange/20 text-brand-orange text-[10px] font-black uppercase tracking-widest rounded-full border border-brand-orange/30 hover:bg-brand-orange hover:text-white transition-all">
              Artist Spotlight: Xenia Manasseh
            </Link>
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
              Issue #024
            </span>
          </div>
          
          <h1 className="text-6xl md:text-[10rem] font-editorial font-black leading-[0.85] tracking-tighter mb-8">
            CULTURE <br />
            <span className="text-brand-orange text-glow">IN MOTION</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12">
            East Africa's underground music, street culture, and the movements defining the next generation.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link href="/stories/the-future-of-afro-electronica">
              <button className="group relative px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm overflow-hidden transition-all duration-500 hover:bg-brand-orange hover:text-white">
                <span className="relative z-10 flex items-center gap-3">
                  Read Feature <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </Link>
            <button className="group px-10 py-5 border border-white/20 text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all duration-300">
              <span className="flex items-center gap-3">
                Watch Issue Film <Play size={18} fill="currentColor" />
              </span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Featured Issue Section */}
      <section className="py-32 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-editorial font-black mb-6">
                THE UNDERGROUND <br /> <span className="text-white/20">EDITION</span>
              </h2>
              <p className="text-white/50 text-lg">
                Exploring the sonic landscapes of Nairobi, Dar es Salaam, and Kampala. A deep dive into the artists breaking boundaries and redefining African sounds.
              </p>
            </div>
            <button className="text-brand-orange font-bold uppercase tracking-[0.2em] text-sm flex items-center gap-4 hover:gap-6 transition-all group">
              Explore All Issues <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 group relative overflow-hidden aspect-[16/9] bg-surface-muted">
               <img 
                src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1200&auto=format&fit=crop" 
                alt="Featured Art"
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-10 left-10 right-10">
                <span className="text-brand-orange font-bold uppercase text-xs tracking-widest mb-2 block">Cover Story</span>
                <h3 className="text-4xl font-editorial font-black text-white mb-4 group-hover:text-brand-orange transition-colors">
                  THE FUTURE OF AFRO-ELECTRONICA
                </h3>
                <div className="flex items-center gap-6 text-white/50 text-xs font-bold uppercase tracking-widest">
                  <span>8 Min Read</span>
                  <span>Photography by Hot & Pop</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-8">
              {[1, 2].map((item) => (
                <div key={item} className="flex-1 group bg-surface p-8 border border-white/5 hover:border-brand-orange/30 transition-all duration-500">
                  <span className="text-white/30 font-bold uppercase text-[10px] tracking-widest mb-4 block">Spotlight</span>
                  <h4 className="text-2xl font-editorial font-black mb-4 leading-tight group-hover:text-brand-orange transition-colors">
                    MEET THE PRODUCERS <br /> BEHIND THE BEATS
                  </h4>
                  <p className="text-white/40 text-sm mb-6 line-clamp-2">
                    Inside the home studios of the creative minds shaping the East African soundscape.
                  </p>
                  <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-orange group-hover:border-brand-orange transition-all">
                    <ArrowRight size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trending / Feed Section */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <Star size={24} className="text-brand-orange fill-brand-orange" />
            <h2 className="text-3xl font-editorial font-black tracking-tight">TRENDING STORIES</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <Link key={i} href="/stories/the-future-of-afro-electronica" className="group flex flex-col gap-6">
                <div className="aspect-[4/5] overflow-hidden bg-surface-muted relative">
                  <img 
                    src={`https://images.unsplash.com/photo-${1550000000000 + i * 1000}?q=80&w=600&auto=format&fit=crop`}
                    alt="Story Art"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 w-12 h-12 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                    <Mic2 size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-brand-orange text-[10px] font-black uppercase tracking-[0.2em]">Interviews</span>
                    <span className="w-1 h-1 bg-white/20 rounded-full" />
                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">May 2026</span>
                  </div>
                  <h3 className="text-2xl font-editorial font-black leading-tight group-hover:text-brand-orange transition-colors cursor-pointer mb-3">
                    BEYOND THE STAGE: A DAY IN THE LIFE
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    We spent 24 hours with the rising star as they prepare for their first international tour.
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Spacing for Player */}
      <footer className="py-20 text-center text-white/20 uppercase tracking-[0.4em] text-[10px] font-bold pb-40">
        Hot & Pop © 2026 — All Rights Reserved
      </footer>

      <MusicPlayer />
    </main>
  );
}
