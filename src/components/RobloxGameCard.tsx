"use client";

import React from "react";
import Image from "next/image";
import { QARecord } from "@/types/portfolio";

interface RobloxGameCardProps {
  record: QARecord;
}

export const RobloxGameCard: React.FC<RobloxGameCardProps> = ({ record }) => {
  return (
    <div className="group rounded-2xl border border-zinc-800 bg-zinc-950 p-3 sm:p-3.5 shadow-xs hover:shadow-lg hover:border-zinc-800 transition-all duration-300">
      {/* Game Artwork Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800">
        <Image
          src={record.image}
          alt={record.gameName}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
      </div>

      {/* Game Title & Studio */}
      <div className="mt-3 px-1 pb-1">
        <h3 className="text-base font-bold text-zinc-100 tracking-tight group-hover:text-rose-400 transition-colors line-clamp-1 font-sans">
          {record.gameName}
        </h3>
        {record.developer && (
          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
            {record.developerUrl ? (
              <a
                href={record.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-rose-400 transition-colors inline-flex items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                <span>By {record.developer}</span>
                <span className="text-[10px] opacity-70">↗</span>
              </a>
            ) : (
              `By ${record.developer}`
            )}
          </p>
        )}
      </div>
    </div>
  );
};
