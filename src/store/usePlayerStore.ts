import { create } from "zustand";

export type AudioVersion = "original" | "slowed" | "acoustic" | "remix" | "live" | "producer";

export interface Track {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  versions: Record<AudioVersion, string | null>;
}

interface PlayerState {
  currentTrack: Track | null;
  activeVersion: AudioVersion;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  
  // Actions
  setTrack: (track: Track) => void;
  setVersion: (version: AudioVersion) => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  updateProgress: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  currentTrack: {
    id: "1",
    title: "Suburban Dreams",
    artist: "Burna Boy",
    artwork: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&h=200&auto=format&fit=crop",
    versions: {
      original: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      slowed: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      acoustic: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      remix: null,
      live: null,
      producer: null,
    },
  },
  activeVersion: "original",
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.8,

  setTrack: (track) => set({ currentTrack: track, currentTime: 0, activeVersion: "original" }),
  setVersion: (version) => set({ activeVersion: version }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  updateProgress: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration: duration }),
  setVolume: (volume) => set({ volume: volume }),
}));
