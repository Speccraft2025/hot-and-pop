import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HOT & POP | Next-Gen Urban Editorial",
  description: "Immersive editorial media platform focused on East African urban culture, music, and youth movements.",
};

import { AudioEngine } from "@/components/music/AudioEngine";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${syne.variable} ${inter.variable} min-h-screen bg-background text-foreground font-body antialiased selection:bg-brand-orange selection:text-white`}
      >
        <div className="fixed inset-0 bg-noise pointer-events-none z-50" />
        <AudioEngine />
        {children}
      </body>
    </html>
  );
}


