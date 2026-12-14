import React from "react";
import { Shield, Target, Cpu } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: About Statement */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-400 mb-1">
            <Target className="h-4 w-4" />
            <span>BACKGROUND & METHODOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100 font-sans leading-tight">
            How I approach game analysis
          </h2>
          <p className="text-base text-zinc-300 leading-relaxed font-normal">
            I’m pursuing a B.Tech in Artificial Intelligence and Data Science. My focus is Roblox data analytics and development, especially how early gameplay decisions affect progression and retention.
          </p>

          <div className="pt-2 space-y-3">
            <div className="flex items-start gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-4">
              <Shield className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-zinc-100 uppercase">
                  Player progression
                </h4>
                <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">
                  Which tutorial step takes the longest? Where do new players leave before their first reward?
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-4">
              <Cpu className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-zinc-100 uppercase">
                  Developer Mindset
                </h4>
                <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">
                  I use Luau to build and refine the mechanics behind those player experiences.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Personal Narrative & Workflow */}
        <div className="lg:col-span-7 rounded-3xl border border-zinc-800/90 bg-zinc-950 p-7 sm:p-9 shadow-xs space-y-6">
          <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <h3 className="text-xl font-bold text-zinc-100 tracking-tight">
              About Beswin Joe (@beswinjee)
            </h3>
            <p>
              As a Game Analyst, I follow the player’s path from the first interaction to the next objective. I look for unclear feedback, stalled progression and controls that get in the way.
            </p>
            <p>
              My Luau experience helps me trace those moments back to the game systems involved. I document the conditions, recommend a change and check the result on desktop and mobile.
            </p>
          </div>

          <div className="border-t border-zinc-800 pt-5">
            <h4 className="mb-3 font-bold">Python &amp; SQL</h4>
            <p className="text-sm leading-relaxed text-zinc-300">
              I have a strong background in Python libraries and SQL. For example, I can use SQL to group players by their first session, then use pandas to compare how many return after earning their first reward.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
