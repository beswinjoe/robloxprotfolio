"use client";

import React, { useState, useMemo } from "react";
import { BUG_REPORTS, QA_RECORDS } from "@/data/portfolioData";
import { RobloxGameCard } from "@/components/RobloxGameCard";
import { BugReportModal } from "./BugReportModal";
import { Search, ArrowUpRight } from "lucide-react";

const findings = [
  {
    id: "BUG-03",
    game: "The Update Game",
    title: "Quest text blocks the jump button",
    impact: "On smaller screens, a long objective intercepts taps meant for Jump. Players can lose control mid-quest.",
    action: "Reserve space for touch controls and wrap the objective above them.",
  },
  {
    id: "BUG-02",
    game: "Cooked",
    title: "Two players can claim one meal",
    impact: "Simultaneous pickups give both players the same dish, letting a team serve twice from one preparation.",
    action: "Have the server assign the dish to the first player before processing another pickup.",
  },
];

export const GameAnalysisSection: React.FC = () => {
  const [reportId, setReportId] = useState<string | null>(null);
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
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
          I review Roblox games from a player’s perspective, trace problems to specific interactions and recommend changes developers can verify.
        </p>
      </div>
      <div className="my-8 grid gap-5 md:grid-cols-2">
        {findings.map((finding) => (
          <article key={finding.id} className="flex flex-col rounded-2xl border border-slate-200 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-600">{finding.game}</p>
            <h3 className="mt-2 text-xl font-bold tracking-tight">{finding.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{finding.impact}</p>
            <p className="mb-6 mt-4 border-l-2 border-rose-300 pl-4 text-sm leading-6">{finding.action}</p>
            <button type="button" onClick={() => setReportId(finding.id)} aria-label={`Read the report for ${finding.game}`} className="mt-auto inline-flex w-fit cursor-pointer items-center gap-1 text-sm font-semibold hover:text-rose-600">
              Read full report <ArrowUpRight size={16} />
            </button>
          </article>
        ))}
      </div>
      <BugReportModal report={BUG_REPORTS.find((report) => report.id === reportId) ?? null} onClose={() => setReportId(null)} />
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
            className="w-full rounded-2xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-slate-900 focus:outline-none transition-colors shadow-2xs"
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
        <div className="text-center py-16 rounded-3xl border border-gray-200 bg-gray-50/50 text-sm text-slate-500">
          No games match &ldquo;{searchQuery}&rdquo;.
        </div>
      )}
    </section>
  );
};
