"use client";

import React, { useState, useMemo } from "react";
import { QA_RECORDS } from "@/data/portfolioData";
import { RobloxGameCard } from "@/components/RobloxGameCard";
import { Search } from "lucide-react";

export const GameAnalysisSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecords = useMemo(() => {
    return QA_RECORDS.filter((rec) =>
      rec.gameName.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
  }, [searchQuery]);

  return (
    <section id="game-analysis" aria-labelledby="analysis-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8">
      <div id="qa-testing" className="scroll-mt-24">
        <h2 id="analysis-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Game Analysis</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-zinc-300">
          I use SQL to compare player groups and Python to explore how they progress. I focus on where players leave the tutorial, how long it takes to earn a first reward and who comes back the next day.
        </p>
      </div>
      <div className="mb-6 mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-2xl font-bold tracking-tight">Games reviewed</h3>
        {/* Search */}
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            aria-label="Search games" placeholder="Search games"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 py-2.5 text-xs text-zinc-100 placeholder-slate-400 focus:border-slate-900 focus:outline-none transition-colors shadow-2xs"
          />
        </div>
      </div>

      {/* Clean Grid: Thumbnail & Name Only */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredRecords.map((record) => (
          <RobloxGameCard key={record.id} record={record} />
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <div className="text-center py-16 rounded-3xl border border-zinc-800 bg-zinc-900/50 text-sm text-zinc-300">
          No games match &ldquo;{searchQuery}&rdquo;.
        </div>
      )}
    </section>
  );
};
