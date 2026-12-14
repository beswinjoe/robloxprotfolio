import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_HERO } from "@/data/portfolioData";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-12 px-4 sm:px-6 lg:px-8 text-xs text-zinc-300">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="relative h-6 w-6 shrink-0">
              <Image
                src="/logo.png"
                alt="Beswin Joe Logo"
                fill
                sizes="24px"
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="text-base font-bold text-zinc-100 font-sans">
              Beswin Joe<span className="text-rose-500 font-black">.</span>
            </span>
            <span className="text-gray-300">•</span>
            <span className="font-sans text-zinc-300">@{PORTFOLIO_HERO.username}</span>
          </div>
          <p className="text-xs text-zinc-300 max-w-sm">
            Roblox Developer & Game Analyst. Gameplay analysis, Luau scripting and 3D modeling.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-zinc-300">
          <Link href="#hero" className="hover:text-zinc-100 transition-colors">
            Home
          </Link>
          <Link href="#game-analysis" className="hover:text-zinc-100 transition-colors">
            Game Analysis
          </Link>
          <Link href="#gallery" className="hover:text-zinc-100 transition-colors">
            Games
          </Link>
          <Link href="#modeling" className="hover:text-zinc-100 transition-colors">
            Modeling
          </Link>
          <Link href="#about" className="hover:text-zinc-100 transition-colors">
            About
          </Link>
          <Link href="#contact" className="hover:text-zinc-100 transition-colors">
            Contact
          </Link>
        </div>

        {/* Back to top */}
        <div className="flex items-center gap-3">
          <Link
            href="#hero"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-rose-700 hover:text-white hover:border-slate-950 transition-colors shadow-2xs"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-8 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
        <p>© {new Date().getFullYear()} Beswin Joe. All rights reserved.</p>
        <p>
          Roblox is a registered trademark of Roblox Corporation. This is an independent creator portfolio.
        </p>
      </div>
    </footer>
  );
};
