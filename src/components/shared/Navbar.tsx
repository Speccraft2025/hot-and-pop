"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Globe, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Stories", href: "/stories" },
  { name: "Music", href: "/music" },
  { name: "Issues", href: "/issues" },
  { name: "Artists", href: "/artists" },
  { name: "Discover", href: "/discover" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out px-6 py-4",
        isScrolled ? "py-3" : "py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative z-[110]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col leading-none"
          >
            <span className="font-editorial text-2xl font-black tracking-tighter text-white">
              HOT <span className="text-brand-orange">&</span> POP
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 ml-0.5">
              Urban Editorial
            </span>
          </motion.div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 glass px-8 py-3 rounded-full">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-brand-orange transition-colors"
            >
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {link.name}
              </motion.span>
            </Link>
          ))}
          <div className="w-[1px] h-4 bg-white/10 mx-2" />
          <Link
            href="/magazine"
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-orange hover:text-white transition-colors group"
          >
            <BookOpen size={14} className="group-hover:rotate-12 transition-transform" /> Flip Mode
          </Link>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/admin" className="text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-colors">
            Studio
          </Link>
          <button className="text-white/70 hover:text-white transition-colors">
            <Search size={20} />
          </button>
          <button className="text-white/70 hover:text-white transition-colors">
            <Globe size={20} />
          </button>
          <button className="px-5 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-orange hover:text-white transition-all duration-300">
            Join
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-[110] text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-black z-[105] flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-editorial font-black text-white hover:text-brand-orange transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
