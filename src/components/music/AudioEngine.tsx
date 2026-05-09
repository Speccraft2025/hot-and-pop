"use client";

import React, { useEffect, useRef } from "react";
import { usePlayerStore } from "@/store/usePlayerStore";

export function AudioEngine() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { 
    currentTrack, 
    activeVersion, 
    isPlaying, 
    volume, 
    currentTime,
    setIsPlaying, 
    updateProgress, 
    setDuration 
  } = usePlayerStore();

  // Handle source change (Track or Version)
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      const source = currentTrack.versions[activeVersion];
      if (source) {
        const prevTime = audioRef.current.currentTime;
        audioRef.current.src = source;
        audioRef.current.load();
        
        // Preserve timestamp
        audioRef.current.currentTime = prevTime;
        
        if (isPlaying) {
          audioRef.current.play().catch(e => console.error("Playback failed", e));
        }
      }
    }
  }, [currentTrack, activeVersion]);

  // Handle Play/Pause
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Handle Volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle Manual Progress updates from store (e.g. seeking)
  // To avoid loops, we check if the difference is significant
  useEffect(() => {
    if (audioRef.current) {
      const diff = Math.abs(audioRef.current.currentTime - currentTime);
      if (diff > 1) { // Only seek if diff is more than 1 second (manual seek)
        audioRef.current.currentTime = currentTime;
      }
    }
  }, [currentTime]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      updateProgress(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <audio
      ref={audioRef}
      onTimeUpdate={handleTimeUpdate}
      onLoadedMetadata={handleLoadedMetadata}
      onEnded={handleEnded}
      hidden
    />
  );
}
