import React from "react";
import { Navbar } from "@/components/shared/Navbar";
import { MusicPlayer } from "@/components/music/MusicPlayer";
import { ArrowLeft, Share2, Bookmark, MessageSquare, Play } from "lucide-react";
import Link from "next/link";

export default function StoryPage() {
  return (
    <main className="relative min-h-screen bg-black">
      <Navbar />
      
      {/* Cinematic Header */}
      <section className="relative h-[80vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2000&auto=format&fit=crop" 
            alt="Story Header"
            className="w-full h-full object-cover grayscale opacity-70"
          />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto px-6 pb-20 w-full">
          <Link href="/" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 uppercase tracking-widest text-[10px] font-bold group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to culture
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-brand-orange text-white text-[10px] font-black uppercase tracking-widest rounded-sm">
              Featured
            </span>
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
              8 Minute Read
            </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-editorial font-black leading-[0.9] tracking-tighter mb-8">
            THE FUTURE OF <br /> <span className="text-brand-orange">AFRO-ELECTRONICA</span>
          </h1>
          
          <div className="flex items-center justify-between py-8 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-muted overflow-hidden">
                <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=100&h=100&auto=format&fit=crop" alt="Author" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Kelvin M.</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Cultural Analyst</span>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <button className="text-white/40 hover:text-white transition-colors"><Share2 size={20} /></button>
              <button className="text-white/40 hover:text-white transition-colors"><Bookmark size={20} /></button>
              <button className="text-white/40 hover:text-white transition-colors"><MessageSquare size={20} /></button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="relative py-24 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Intro Text */}
          <p className="text-2xl md:text-3xl font-editorial text-white/80 leading-relaxed mb-16 italic border-l-4 border-brand-orange pl-8">
            "We are not just making music; we are archiving a digital revolution that sounds like the heartbeat of our cities."
          </p>

          <div className="prose prose-invert prose-orange max-w-none">
            <p className="text-xl text-white/60 leading-relaxed mb-8">
              The streets of Nairobi are vibrating with a new frequency. It's not just the traffic or the bustle of the markets; it's a sonic shift that has been brewing in the bedroom studios of East Africa for the last five years. 
            </p>
            
            <h2 className="text-4xl font-editorial font-black text-white mt-16 mb-8 uppercase tracking-tight">
              A Digital Pulse
            </h2>
            
            <p className="text-xl text-white/60 leading-relaxed mb-8">
              From the industrial neighborhoods of Kampala to the coastal breezes of Dar es Salaam, producers are taking the heavy basslines of traditional percussion and marrying them with the crystalline textures of European techno and the rhythmic complexity of South African Amapiano. 
            </p>

            {/* Inline Media Block */}
            <div className="my-16 p-8 bg-surface border border-white/5 rounded-2xl flex flex-col md:flex-row items-center gap-8 group cursor-pointer hover:border-brand-orange/20 transition-all duration-500">
              <div className="w-32 h-32 bg-black rounded-xl overflow-hidden flex-shrink-0 relative">
                <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&h=200&auto=format&fit=crop" alt="Track Art" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-transparent transition-colors">
                  <Play size={32} fill="white" className="text-white" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-orange mb-2 block">Listen While You Read</span>
                <h4 className="text-2xl font-editorial font-black text-white mb-2 uppercase">SYNCED HEARTBEATS (EXTENDED MIX)</h4>
                <p className="text-sm text-white/40 font-medium">Blinky Bill x Hot & Pop Sessions</p>
              </div>
            </div>

            <p className="text-xl text-white/60 leading-relaxed mb-8">
              The result is "Afro-Electronica," a genre that defies easy categorization but demands attention. It's music that feels at home in a dark warehouse club as much as it does in a vibrant outdoor festival.
            </p>
            
            <div className="grid grid-cols-2 gap-4 my-16">
              <img src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop" alt="Studio" className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop" alt="Crowd" className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>

            <p className="text-xl text-white/60 leading-relaxed mb-8">
              As we look toward the next decade, the question isn't whether this sound will go global, but how the global market will adapt to a sound that is so authentically rooted in the African experience.
            </p>
          </div>

          <div className="mt-24 pt-12 border-t border-white/10 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/20 mb-8">End of Story</span>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-brand-orange hover:text-white transition-all">Share Story</button>
              <button className="px-8 py-3 border border-white/20 text-white font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all">Next Read</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Spacing */}
      <div className="h-40" />

      <MusicPlayer />
    </main>
  );
}
