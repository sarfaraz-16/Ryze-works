import React from "react";
import { Sparkles, BookOpen, Globe, Briefcase, Utensils } from "lucide-react";

interface ProjectMockupProps {
  slug: string;
  className?: string;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ slug, className = "w-full h-full" }) => {
  switch (slug.toLowerCase()) {
    case "narchuvai-foods":
      return (
        <div className={`w-full h-full bg-gradient-to-br from-[#2a180a] via-[#170c05] to-[#080417] relative flex items-center justify-center p-4 overflow-hidden ${className}`}>
          <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.22)_0%,transparent_70%)] pointer-events-none" />
          <div className="w-52 sm:w-60 bg-[#120b06] rounded-3xl border border-amber-400/25 group-hover:border-amber-400/45 shadow-2xl flex flex-col justify-between p-5 transition-colors duration-200 select-none">
            <div className="flex items-center justify-between border-b border-amber-500/15 pb-2.5 mb-3">
              <span className="font-serif text-xs font-bold text-amber-200">Narchuvai Foods</span>
              <Utensils className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-[11px] text-zinc-300 leading-relaxed mb-3">
              Authentic Chettinad heritage connected with contemporary storytelling for ghee, millet laddoos &amp; health mix.
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-amber-300/90 pt-2 border-t border-white/10">
              <span>BRAND &amp; VIDEO</span>
              <span>IN PROGRESS</span>
            </div>
          </div>
        </div>
      );

    case "sri-pragyaa":
      return (
        <div className={`w-full h-full bg-gradient-to-br from-[#0e1b33] via-[#091224] to-[#080417] relative flex items-center justify-center p-4 overflow-hidden ${className}`}>
          <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.22)_0%,transparent_70%)] pointer-events-none" />
          <div className="w-52 sm:w-60 bg-[#070d1b] rounded-3xl border border-cyan-400/25 group-hover:border-cyan-400/45 shadow-2xl flex flex-col justify-between p-5 transition-colors duration-200 select-none">
            <div className="flex items-center justify-between border-b border-cyan-500/15 pb-2.5 mb-3">
              <span className="text-xs font-bold text-cyan-200">Sri Pragyaa CA</span>
              <BookOpen className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-[11px] text-zinc-300 leading-relaxed mb-3">
              Founder philosophy, academy identity and aspirant-focused CA &amp; CMA education storytelling.
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-cyan-300/90 pt-2 border-t border-white/10">
              <span>SCRIPTS &amp; CONTENT</span>
              <span>EDUCATION</span>
            </div>
          </div>
        </div>
      );

    case "eththisai":
      return (
        <div className={`w-full h-full bg-gradient-to-br from-[#1f0c38] via-[#130824] to-[#080417] relative flex items-center justify-center p-4 overflow-hidden ${className}`}>
          <div className="absolute top-0 right-0 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.26)_0%,transparent_70%)] pointer-events-none" />
          <div className="w-52 sm:w-60 bg-[#0c0618] rounded-3xl border border-violet-400/30 group-hover:border-violet-400/50 shadow-2xl flex flex-col justify-between p-5 transition-colors duration-200 select-none">
            <div className="flex items-center justify-between border-b border-violet-500/15 pb-2.5 mb-3">
              <span className="text-xs font-bold text-violet-200">Eththisai</span>
              <Globe className="w-4 h-4 text-[#B896FF]" />
            </div>
            <div className="text-[11px] text-zinc-300 leading-relaxed mb-3">
              Communicating a global Tamil community and event initiatives through cohesive social planning.
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-[#B896FF] pt-2 border-t border-white/10">
              <span>SOCIAL &amp; EVENTS</span>
              <span>COMMUNITY</span>
            </div>
          </div>
        </div>
      );

    case "china-india-business-bridge":
      return (
        <div className={`w-full h-full bg-gradient-to-br from-[#0a231e] via-[#061512] to-[#080417] relative flex items-center justify-center p-4 overflow-hidden ${className}`}>
          <div className="absolute -bottom-10 -right-10 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.22)_0%,transparent_70%)] pointer-events-none" />
          <div className="w-52 sm:w-60 bg-[#061210] rounded-3xl border border-emerald-400/30 group-hover:border-emerald-400/50 shadow-2xl flex flex-col justify-between p-5 transition-colors duration-200 select-none">
            <div className="flex items-center justify-between border-b border-emerald-500/15 pb-2.5 mb-3">
              <span className="text-xs font-bold text-emerald-200">CIBB</span>
              <Briefcase className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-[11px] text-zinc-300 leading-relaxed mb-3">
              China India Business Bridge — communicating community value through Reel, post and story planning.
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-emerald-300 pt-2 border-t border-white/10">
              <span>REELS &amp; STORIES</span>
              <span>B2B COMMUNITY</span>
            </div>
          </div>
        </div>
      );

    case "happy-break":
      return (
        <div className={`w-full h-full bg-gradient-to-br from-[#1f2c14] via-[#101809] to-[#080417] relative flex items-center justify-center p-4 overflow-hidden ${className}`}>
          <div className="absolute -top-10 -left-10 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(132,204,22,0.2)_0%,transparent_70%)] pointer-events-none" />
          <div className="w-52 sm:w-60 bg-[#0d1408] rounded-3xl border border-lime-400/30 group-hover:border-lime-400/50 shadow-2xl flex flex-col justify-between p-5 transition-colors duration-200 select-none">
            <div className="flex items-center justify-between border-b border-lime-500/15 pb-2.5 mb-3">
              <span className="text-xs font-bold text-lime-200">Happy Break</span>
              <Utensils className="w-4 h-4 text-lime-400" />
            </div>
            <div className="text-[11px] text-zinc-300 leading-relaxed mb-3">
              Brand launch creatives, menu systems &amp; visual storytelling for Chennai&apos;s wholesome breakfast bowls.
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-lime-300 pt-2 border-t border-white/10">
              <span>POSTERS &amp; LAUNCH</span>
              <span>FOOD &amp; HOSPITALITY</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className={`w-full h-full bg-[#0d0e17] rounded-2xl flex items-center justify-center ${className}`}>
          <Sparkles className="w-8 h-8 text-[#B896FF]" />
        </div>
      );
  }
};
