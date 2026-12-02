import React from "react";
import { ArrowUpRight, Sparkles, BookOpen, Globe, Briefcase } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { FEATURED_PROJECTS } from "@/data/siteData";

export const FeaturedWork: React.FC = () => {
  const renderProjectVisual = (slug: string) => {
    switch (slug) {
      case "narchuvai-foods":
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#2a180a] via-[#170c05] to-[#080417] relative flex items-center justify-center p-6 group-hover:scale-105 transition-transform duration-700 ease-out">
            <div className="w-full max-w-[270px] bg-[#0e0906]/90 border border-amber-500/25 rounded-2xl p-5 shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-amber-500/15 pb-2.5">
                <span className="text-xs font-serif font-bold text-amber-200">Narchuvai Foods</span>
                <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  Chettinad Heritage
                </span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">
                Blending authentic heritage with contemporary storytelling for ghee, millet laddoos &amp; health mix.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Brand Strategy", "Video Production", "Social"].map((t) => (
                  <span key={t} className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-amber-200/90 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case "sri-pragyaa":
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#0e1b33] via-[#091224] to-[#080417] relative flex items-center justify-center p-6 group-hover:scale-105 transition-transform duration-700 ease-out">
            <div className="w-full max-w-[270px] bg-[#070d1b]/90 border border-cyan-500/25 rounded-2xl p-5 shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-cyan-500/15 pb-2.5">
                <span className="text-xs font-bold text-cyan-200">Sri Pragyaa CA</span>
                <BookOpen className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">
                Founder philosophy, academy identity and aspirant-focused CA &amp; CMA education storytelling.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Scripting", "Content Planning", "Education"].map((t) => (
                  <span key={t} className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-cyan-200/90 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case "eththisai":
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#1f0c38] via-[#130824] to-[#080417] relative flex items-center justify-center p-6 group-hover:scale-105 transition-transform duration-700 ease-out">
            <div className="w-full max-w-[270px] bg-[#0c0618]/90 border border-violet-500/25 rounded-2xl p-5 shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-violet-500/15 pb-2.5">
                <span className="text-xs font-bold text-violet-200">Eththisai</span>
                <Globe className="w-4 h-4 text-[#B896FF]" />
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">
                Global Tamil community &amp; event communication initiatives powered by cohesive social storytelling.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Social Content", "Events", "Community"].map((t) => (
                  <span key={t} className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-violet-200/90 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case "china-india-business-bridge":
        return (
          <div className="w-full h-full bg-gradient-to-br from-[#0a231e] via-[#061512] to-[#080417] relative flex items-center justify-center p-6 group-hover:scale-105 transition-transform duration-700 ease-out">
            <div className="w-full max-w-[270px] bg-[#061210]/90 border border-emerald-500/25 rounded-2xl p-5 shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-emerald-500/15 pb-2.5">
                <span className="text-xs font-bold text-emerald-200">CIBB</span>
                <Briefcase className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">
                China India Business Bridge — communicating community value through Reel, post &amp; story planning.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Reel Planning", "Posts & Stories", "B2B"].map((t) => (
                  <span key={t} className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-emerald-200/90 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-full bg-[#0d0e17] flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-[#B896FF]" />
          </div>
        );
    }
  };

  return (
    <section id="work" className="py-24 max-w-7xl mx-auto px-6 relative">
      {/* Ambient baseline glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-[#1E085A]/30 via-transparent to-transparent pointer-events-none" />

      <SectionHeader
        eyebrow="SELECTED PROJECTS"
        title="Brand building, content strategy and visual storytelling in action."
        linkText="VIEW ALL PROJECTS"
        linkHref="/work"
      />

      {/* 2-Column Responsive Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FEATURED_PROJECTS.map((project) => (
          <TiltCard3D
            key={project.id}
            href={`/projects/${project.slug}`}
            ariaLabel={`View project: ${project.title}`}
            data-cursor="VIEW"
            className="group rounded-2xl bg-[#0d0e17]/90 border border-white/[0.08] hover:border-[#B896FF]/40 overflow-hidden shadow-2xl shadow-black/50 hover:shadow-[#1E085A]/40 flex flex-col justify-between h-full"
          >
            {/* Visual Container */}
            <div className="w-full h-56 overflow-hidden relative border-b border-white/[0.06] [transform:translateZ(10px)] transition-transform duration-300">
              {renderProjectVisual(project.slug)}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-200">
                {project.industry}
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6 flex flex-col justify-between flex-grow [transform:translateZ(22px)] transition-transform duration-300">
              <div>
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[#B896FF] block mb-1.5">
                  {project.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#B896FF] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium text-zinc-400 group-hover:text-white transition-colors">
                <span>{project.linkText}</span>
                <ArrowUpRight className="w-4 h-4 text-[#B896FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </TiltCard3D>
        ))}
      </div>
    </section>
  );
};
