import React from "react";
import { Navbar } from "@/components/shared/Navbar";
import { MusicPlayer } from "@/components/music/MusicPlayer";
import { ArrowRight, Play, Mic2, Instagram, Twitter, Youtube, Disc } from "lucide-react";
import Link from "next/link";

export default function ArtistPage() {
  return (
    <main className="relative min-h-screen bg-black">
      <Navbar />
      
      {/* Artist Profile Header */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        {/* Background Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1520110120835-c96a9efaf5fa?q=80&w=2000&auto=format&fit=crop" 
            alt="Artist Background"
            className="w-full h-full object-cover grayscale opacity-60"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-end gap-12">
          {/* Profile Picture */}
          <div className="w-64 h-64 md:w-96 md:h-96 flex-shrink-0 relative group">
            <div className="absolute inset-0 border-2 border-brand-orange scale-105 opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&h=800&auto=format&fit=crop" 
              alt="Artist Profile"
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
            />
          </div>

          <div className="flex-1 pb-12">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-brand-orange/20 text-brand-orange text-[10px] font-black uppercase tracking-widest rounded-full border border-brand-orange/30">
                Verified Artist
              </span>
              <div className="flex items-center gap-4 text-white/40">
                <Instagram size={18} className="hover:text-white cursor-pointer transition-colors" />
                <Twitter size={18} className="hover:text-white cursor-pointer transition-colors" />
                <Youtube size={18} className="hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            <h1 className="text-7xl md:text-[10rem] font-editorial font-black leading-[0.8] tracking-tighter mb-8 text-white uppercase">
              XENIA <br /> <span className="text-brand-orange text-glow">MANASSEH</span>
            </h1>

            <p className="text-xl text-white/50 max-w-xl mb-12 font-medium">
              The voice of a new generation. Merging neo-soul with the rhythmic heartbeat of Nairobi.
            </p>

            <div className="flex gap-6">
              <button className="px-10 py-4 bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-brand-orange hover:text-white transition-all flex items-center gap-3">
                <Play size={16} fill="currentColor" /> Play Latest Release
              </button>
              <button className="px-10 py-4 border border-white/20 text-white font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all">
                Follow Artist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
          
          {/* Discography (Left Side) */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-4 mb-12">
              <Disc size={24} className="text-brand-orange" />
              <h2 className="text-3xl font-editorial font-black tracking-tight uppercase">Essential Releases</h2>
            </div>

            <div className="flex flex-col gap-4">
              {[
                { title: "Maybe", album: "Fallin' Apart", year: "2023", duration: "3:45" },
                { title: "Lowkey", album: "Single", year: "2024", duration: "3:12" },
                { title: "Anticipating", album: "Fallin' Apart", year: "2023", duration: "4:20" },
                { title: "Ni Wareva", album: "Single", year: "2022", duration: "3:58" },
              ].map((track, i) => (
                <div key={i} className="group flex items-center gap-6 p-4 bg-surface/30 hover:bg-surface border border-white/5 hover:border-brand-orange/20 transition-all duration-300 rounded-xl cursor-pointer">
                  <div className="w-12 h-12 bg-black flex-shrink-0 overflow-hidden rounded-lg">
                    <img src={`https://images.unsplash.com/photo-${1500000000000 + i * 1000}?q=80&w=100&h=100&auto=format&fit=crop`} alt="Album Art" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold tracking-tight group-hover:text-brand-orange transition-colors">{track.title}</h4>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{track.album} • {track.year}</p>
                  </div>
                  <div className="text-white/20 text-xs font-mono group-hover:text-white/50 transition-colors">
                    {track.duration}
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={12} fill="currentColor" className="text-white" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20">
              <div className="flex items-center gap-4 mb-12">
                <Mic2 size={24} className="text-brand-orange" />
                <h2 className="text-3xl font-editorial font-black tracking-tight uppercase">Featured In</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2].map((item) => (
                  <Link key={item} href="/stories/the-future-of-afro-electronica" className="group">
                    <div className="aspect-video bg-surface-muted overflow-hidden mb-4 rounded-xl">
                      <img src={`https://images.unsplash.com/photo-${1510000000000 + item * 1000}?q=80&w=600&auto=format&fit=crop`} alt="Article" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                    </div>
                    <h4 className="text-xl font-editorial font-black uppercase group-hover:text-brand-orange transition-colors">
                      Exploring the Soul of the City
                    </h4>
                    <p className="text-sm text-white/40 mt-2 line-clamp-2">
                      An exclusive interview with Xenia Manasseh on her creative process and the future of R&B.
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* About / Sidebar (Right Side) */}
          <div className="md:col-span-5">
            <div className="sticky top-32">
              <div className="glass p-10 rounded-3xl border border-white/5">
                <h3 className="text-2xl font-editorial font-black mb-8 uppercase tracking-tight">Biography</h3>
                <div className="space-y-6 text-white/60 leading-relaxed text-lg">
                  <p>
                    Born and raised in Nairobi, Xenia Manasseh is a singer-songwriter whose music transcends geographical boundaries while remaining deeply rooted in her East African heritage.
                  </p>
                  <p>
                    With a background in Jazz and Soul, she has developed a sound that is both atmospheric and intimate, earning her a reputation as one of the most exciting voices in the contemporary R&B scene.
                  </p>
                  <p>
                    Her debut album, 'Fallin' Apart', received widespread critical acclaim for its vulnerable storytelling and lush production.
                  </p>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-6">Gallery</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="aspect-square bg-surface-muted overflow-hidden rounded-lg cursor-pointer hover:opacity-80 transition-opacity">
                        <img src={`https://images.unsplash.com/photo-${1520000000000 + i * 1000}?q=80&w=200&h=200&auto=format&fit=crop`} alt="Gallery" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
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
