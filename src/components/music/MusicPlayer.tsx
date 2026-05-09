"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Volume2, ListMusic, Repeat, Shuffle, Layers } from "lucide-react";
import { usePlayerStore, AudioVersion } from "@/store/usePlayerStore";
import { cn } from "@/lib/utils";

const versions: { id: AudioVersion; label: string }[] = [
  { id: "original", label: "Original" },
  { id: "slowed", label: "Slowed + Reverb" },
  { id: "acoustic", label: "Acoustic" },
  { id: "remix", label: "Remix" },
  { id: "live", label: "Live" },
  { id: "producer", label: "Producer Cut" },
];

export function MusicPlayer() {
  const { 
    currentTrack, 
    activeVersion, 
    isPlaying, 
    currentTime, 
    duration, 
    volume,
    togglePlay, 
    setVersion,
    setVolume,
    updateProgress
  } = usePlayerStore();

  const [isVersionMenuOpen, setIsVersionMenuOpen] = useState(false);

  if (!currentTrack) return null;

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const progress = (currentTime / duration) * 100 || 0;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 w-full z-[100] px-4 pb-4 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto glass rounded-2xl h-24 px-6 flex items-center justify-between border-t border-white/5 shadow-2xl pointer-events-auto relative">
        
        {/* Version Switcher Popover */}
        <AnimatePresence>
          {isVersionMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: -10, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute bottom-full right-40 mb-4 w-48 glass rounded-xl border border-white/10 p-2 overflow-hidden"
            >
              <div className="text-[10px] font-black uppercase tracking-widest text-white/30 px-3 py-2 border-b border-white/5 mb-1">
                Select Version
              </div>
              {versions.map((v) => {
                const isAvailable = currentTrack.versions[v.id] !== null;
                return (
                  <button
                    key={v.id}
                    disabled={!isAvailable}
                    onClick={() => {
                      setVersion(v.id);
                      setIsVersionMenuOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-between group",
                      activeVersion === v.id ? "bg-brand-orange text-white" : "text-white/60 hover:bg-white/5 hover:text-white",
                      !isAvailable && "opacity-20 cursor-not-allowed"
                    )}
                  >
                    {v.label}
                    {activeVersion === v.id && <div className="w-1 h-1 bg-white rounded-full animate-pulse" />}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Track Info */}
        <div className="flex items-center gap-4 w-1/4">
          <div className="w-14 h-14 bg-surface-muted rounded-lg overflow-hidden group relative flex-shrink-0">
            <img 
              src={currentTrack.artwork} 
              alt="Track Art"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-brand-orange/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col truncate">
            <span className="text-sm font-black text-white tracking-tight truncate">
              {currentTrack.title}
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
              {currentTrack.artist}
            </span>
            <div className="mt-1 flex items-center gap-2">
               <span className="text-[9px] font-black uppercase px-1.5 py-0.5 bg-brand-orange/10 text-brand-orange rounded border border-brand-orange/20">
                {activeVersion}
              </span>
            </div>
          </div>
        </div>

        {/* Controls & Progress */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-xl px-8">
          <div className="flex items-center gap-8">
            <button className="text-white/30 hover:text-white transition-colors">
              <Shuffle size={16} />
            </button>
            <button className="text-white/60 hover:text-white transition-colors">
              <SkipBack size={22} fill="currentColor" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
            <button className="text-white/60 hover:text-white transition-colors">
              <SkipForward size={22} fill="currentColor" />
            </button>
            <button className="text-white/30 hover:text-white transition-colors">
              <Repeat size={16} />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full flex items-center gap-4">
            <span className="text-[10px] font-mono text-white/30 w-10 text-right">{formatTime(currentTime)}</span>
            <div 
              className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden relative group cursor-pointer"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const pct = x / rect.width;
                updateProgress(pct * duration);
              }}
            >
              <div 
                className="absolute top-0 left-0 h-full bg-brand-orange shadow-[0_0_10px_rgba(255,77,0,0.5)] transition-all duration-100" 
                style={{ width: `${progress}%` }} 
              />
            </div>
            <span className="text-[10px] font-mono text-white/30 w-10">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-6 w-1/4">
          <button 
            onClick={() => setIsVersionMenuOpen(!isVersionMenuOpen)}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest transition-all",
              isVersionMenuOpen ? "bg-brand-orange text-white border-brand-orange" : "text-white/50 hover:text-white hover:border-white/20"
            )}
          >
            <Layers size={14} /> Versions
          </button>
          
          <div className="flex items-center gap-3 group">
            <Volume2 size={18} className="text-white/40 group-hover:text-white transition-colors" />
            <input 
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-brand-orange"
            />
          </div>
          <button className="text-white/40 hover:text-brand-orange transition-colors">
            <ListMusic size={22} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
