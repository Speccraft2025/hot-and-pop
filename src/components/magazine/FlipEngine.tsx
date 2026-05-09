"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BendingPage } from "./BendingPage";
import { cn } from "@/lib/utils";

interface PageData {
  id: number;
  content: React.ReactNode;
}

interface FlipEngineProps {
  pages: PageData[];
}

export function FlipEngine({ pages }: FlipEngineProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  
  const dragX = useMotionValue(0);
  const flipProgress = useMotionValue(0);
  const springProgress = useSpring(flipProgress, { stiffness: 60, damping: 25, mass: 1 });

  const completeFlip = (direction: number) => {
    setIsFlipping(true);
    flipProgress.set(direction);
    
    setTimeout(() => {
      setCurrentPage((prev) => Math.min(Math.max(prev + direction, 0), pages.length - 1));
      flipProgress.set(0);
      setIsFlipping(false);
    }, 800);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-2000 select-none overflow-hidden bg-black">
      {/* Magazine Container */}
      <motion.div 
        className="relative w-[500px] h-[750px] preserve-3d cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDrag={(e, info) => {
          if (isFlipping) return;
          const progress = -info.offset.x / 500;
          flipProgress.set(Math.min(Math.max(progress, -1), 1));
        }}
        onDragEnd={(e, info) => {
          if (isFlipping) return;
          if (info.offset.x < -100) {
            completeFlip(1);
          } else if (info.offset.x > 100) {
            completeFlip(-1);
          } else {
            flipProgress.set(0);
          }
        }}
      >
        
        {/* Background Stack (Static Underneath) */}
        <div className="absolute inset-0 bg-white shadow-2xl overflow-hidden rounded-r-lg">
           {flipProgress.get() >= 0 ? (
             pages[currentPage + 1]?.content || <div className="h-full w-full bg-neutral-900" />
           ) : (
             pages[currentPage - 1]?.content || <div className="h-full w-full bg-neutral-900" />
           )}
        </div>

        {/* The Flipping Layer */}
        <div className="absolute inset-0 preserve-3d pointer-events-none">
          <BendingPage progress={springProgress} side="right">
            <div className="h-full w-full bg-white shadow-inner">
               {pages[currentPage].content}
            </div>
          </BendingPage>
        </div>

        {/* Book Spine / Shadow */}
        <div className="absolute top-0 bottom-0 left-0 w-10 bg-gradient-to-r from-black/40 to-transparent z-50 pointer-events-none" />
        
        {/* Page Edge (Thickness) */}
        <div className="absolute right-0 top-0 bottom-0 w-[4px] bg-neutral-200 border-l border-black/10 z-10" />
      </motion.div>

      {/* Navigation Layer */}
      <div className="absolute inset-x-0 bottom-12 flex justify-center gap-20 z-[100]">
        <button 
          onClick={() => completeFlip(-1)}
          className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 hover:text-brand-orange transition-all"
        >
          Previous
        </button>
        <span className="text-[10px] font-black text-white/50 tracking-widest uppercase">
          Issue 024 — Page {currentPage + 1} of {pages.length}
        </span>
        <button 
          onClick={() => completeFlip(1)}
          className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 hover:text-brand-orange transition-all"
        >
          Next
        </button>
      </div>

      {/* Dynamic Ambient Background (Light Refraction) */}
      <motion.div 
        style={{
          opacity: useTransform(springProgress, [-1, 0, 1], [0.3, 0.1, 0.3])
        }}
        className="absolute inset-0 bg-brand-orange/5 mix-blend-screen pointer-events-none"
      />
    </div>
  );
}
