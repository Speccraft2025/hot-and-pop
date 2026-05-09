"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface BendingPageProps {
  progress: MotionValue<number>;
  children: React.ReactNode;
  side: "left" | "right";
}

export function BendingPage({ progress, children, side }: BendingPageProps) {
  const segmentCount = 20;
  const segments = Array.from({ length: segmentCount });

  return (
    <div className="relative w-full h-full preserve-3d">
      {segments.map((_, i) => (
        <Segment
          key={i}
          index={i}
          total={segmentCount}
          progress={progress}
          side={side}
        >
          {children}
        </Segment>
      ))}
    </div>
  );
}

function Segment({ 
  index, 
  total, 
  progress, 
  side, 
  children 
}: { 
  index: number; 
  total: number; 
  progress: MotionValue<number>; 
  side: "left" | "right";
  children: React.ReactNode;
}) {
  const segmentWidth = 100 / total;
  const leftPos = index * segmentWidth;
  
  // Calculate individual rotation for this segment to create a curve
  // The first segment (near the spine) rotates less, the edge rotates more.
  const rotateY = useTransform(
    progress,
    [0, 1],
    [0, -180 * (Math.pow((index + 1) / total, 0.5))]
  );

  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${leftPos}%`,
        width: `calc(${segmentWidth}% + 1px)`, // Overlap to prevent gaps
        height: "100%",
        transformOrigin: "left center",
        rotateY,
        zIndex: total - index,
      }}
      className="preserve-3d overflow-hidden"
    >
      <div 
        style={{ 
          width: `${total * 100}%`, 
          left: `-${index * 100}%`,
          position: "absolute",
          height: "100%"
        }}
      >
        {children}
      </div>
      
      {/* Dynamic Shadow for the bend */}
      <motion.div
        style={{
          opacity: useTransform(progress, [0, 0.5, 1], [0, 0.3 * (index / total), 0])
        }}
        className="absolute inset-0 bg-black pointer-events-none"
      />
    </motion.div>
  );
}
