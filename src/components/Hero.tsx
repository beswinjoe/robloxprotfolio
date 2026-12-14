import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import type { CSSProperties } from "react";

const skyline = [
  [2, 4, 7, 5, 3],
  [4, 6, 8, 6, 4],
  [3, 5, 7, 4, 3],
  [2, 4, 3, 3, 2],
  [1, 2, 2, 1, 1],
];

function DataSculpture() {
  return (
    <div className="sculpture" aria-hidden="true">
      <div className="voxel-field">
        {skyline.flatMap((row, y) => row.map((height, x) => (
          <div
            key={y * 5 + x}
            className="voxel"
            data-tone={x === 2 || x + y === 3 ? "rose" : height > 3 ? "ink" : "ice"}
            style={{
              left: x * 20 + "%",
              top: y * 20 + "%",
              "--height": height * 5 + "cqw",
              "--phase": -(x + y) * 0.43 + "s",
            } as CSSProperties}
          >
            <i /><i /><i />
          </div>
        )))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden pt-28 pb-6 lg:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="hero-copy relative z-10">
          <p className="mb-5 text-sm font-bold text-rose-400">Game Analyst &amp; Roblox Developer</p>
          <h1 className="text-[clamp(2.65rem,5.2vw,5.1rem)] leading-[1.04] font-extrabold tracking-[-0.055em] text-zinc-100">
            I build games.<br />I study how<br /><span className="text-rose-500">people play.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-300 sm:text-lg">
            I’m Beswin Joe, a B.Tech student focused on Roblox data analytics and development. I use Python and SQL to study player behavior and Luau to build gameplay systems.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-zinc-100">
            <GraduationCap className="shrink-0 text-rose-400" size={20} /> B.Tech in Artificial Intelligence &amp; Data Science
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#game-analysis" className="group inline-flex items-center gap-3 rounded-full bg-rose-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700">
              Explore my analysis <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link href="#contact" className="rounded-full border border-zinc-800 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-zinc-800">Hire me</Link>
          </div>
        </div>
        <DataSculpture />
      </div>
    </section>
  );
}
