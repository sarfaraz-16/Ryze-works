"use client";

import React from "react";
import { Sparkles, BookOpen, Globe, Briefcase, Utensils } from "lucide-react";

export interface ProjectDetailHeroProps {
  slug: string;
  client: string;
  title: string;
  category: string;
  industry: string;
  heroImage?: string;
}

const BRAND_GLOWS: Record<string, string> = {
  "narchuvai-foods": "rgba(245, 158, 11, 0.24)",
  "sri-pragyaa": "rgba(6, 182, 212, 0.24)",
  "eththisai": "rgba(168, 85, 247, 0.25)",
  "china-india-business-bridge": "rgba(16, 185, 129, 0.24)",
  "nostic": "rgba(249, 115, 22, 0.24)",
  "vazhiyoram": "rgba(234, 179, 8, 0.24)",
};

export const ProjectDetailHero: React.FC<ProjectDetailHeroProps> = ({
  slug,
  client,
  title,
  category,
  industry,
  heroImage,
}) => {
  const brandGlow = BRAND_GLOWS[slug.toLowerCase()] || "rgba(168, 85, 247, 0.25)";
  const hasRemoteHero = Boolean(heroImage && heroImage.startsWith("http"));

  const renderIcon = () => {
    switch (slug.toLowerCase()) {
      case "narchuvai-foods":
      case "vazhiyoram":
        return <Utensils className="w-10 h-10 text-amber-300" />;
      case "nostic":
        return <Sparkles className="w-10 h-10 text-orange-300" />;
      case "sri-pragyaa":
        return <BookOpen className="w-10 h-10 text-cyan-300" />;
      case "eththisai":
        return <Globe className="w-10 h-10 text-[#B896FF]" />;
      case "china-india-business-bridge":
        return <Briefcase className="w-10 h-10 text-emerald-300" />;
      default:
        return <Sparkles className="w-10 h-10 text-[#B896FF]" />;
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[440px] border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl shadow-black/90 flex flex-col md:flex-row items-center justify-between md:justify-center gap-5 md:gap-0 p-5 sm:p-8 md:p-12 md:pt-16 md:pb-16 select-none">
      {/* Dynamic Radial Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none opacity-85 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${brandGlow} 0%, transparent 68%)`,
        }}
      />

      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

      {/* Top Left Watermark Tag */}
      <div className="relative z-10 self-start max-w-full truncate md:absolute md:top-6 md:left-6 font-mono text-[10px] uppercase tracking-widest text-zinc-400/90 bg-white/[0.04] backdrop-blur-md px-3 py-1 rounded-full border border-white/10 pointer-events-none">
        {client} {"//"} {industry}
      </div>

      {hasRemoteHero ? (
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-5 md:gap-8 max-w-4xl w-full justify-center py-1 md:py-4">
          <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0B0813]/90 p-2.5 shadow-2xl shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImage}
              alt={`${title} featured campaign creative`}
              className="max-h-[340px] sm:max-h-[390px] w-auto rounded-xl object-contain"
            />
          </div>
          <div className="bg-[#0B0813]/85 border border-white/12 rounded-2xl p-6 sm:p-7 w-full max-w-sm text-left shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-4">
              {renderIcon()}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-violet-300 mb-2">
              {category}
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
            <p className="text-xs font-mono text-zinc-400">{industry}</p>
          </div>
        </div>
      ) : (
        <div className="relative z-10 w-full max-w-md bg-[#0B0813]/90 border border-white/15 rounded-3xl p-8 shadow-2xl text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mx-auto mb-5">
            {renderIcon()}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-violet-300 mb-2">
            {category}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{title}</h2>
          <p className="text-xs font-mono text-zinc-400">{industry}</p>
        </div>
      )}

      {/* Bottom Right Scope Tag */}
      <div className="relative z-10 self-end md:absolute md:bottom-6 md:right-6 font-mono text-[9px] uppercase tracking-widest text-violet-300 bg-violet-950/70 backdrop-blur-md px-3 py-1 rounded-full border border-violet-500/30 pointer-events-none">
        PORTFOLIO ARCHIVE {"//"} RYZEWORKS
      </div>
    </div>
  );
};

export default ProjectDetailHero;
