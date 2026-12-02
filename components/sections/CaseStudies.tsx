import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { CASE_STUDIES } from "@/data/siteData";

export const CaseStudies: React.FC = () => {
  return (
    <section id="case-studies" className="py-24 max-w-7xl mx-auto px-6 relative">
      {/* Ambient baseline glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-[#1E085A]/30 via-transparent to-transparent pointer-events-none" />

      <SectionHeader
        eyebrow="CASE STUDIES"
        title="Deep dives into brand strategy, storytelling and execution."
        linkText="VIEW CASE STUDIES"
        linkHref="/case-studies"
      />

      <div className="grid grid-cols-1 gap-6">
        {CASE_STUDIES.map((cs) => (
          <TiltCard3D
            key={cs.id}
            href={`/case-studies/${cs.slug}`}
            ariaLabel={`View case study: ${cs.title}`}
            data-cursor="VIEW"
            className="group rounded-3xl bg-[#0d0e17]/90 border border-white/[0.08] hover:border-[#B896FF]/40 p-7 sm:p-10 flex flex-col lg:flex-row justify-between gap-8 relative shadow-2xl shadow-black/50 hover:shadow-[#1E085A]/40"
          >
            <div className="z-10 flex-1 [transform:translateZ(18px)] transition-transform duration-300">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-amber-300 bg-amber-500/10 border border-amber-500/25 px-3 py-1 rounded-full mb-4">
                <Sparkles className="w-3 h-3" />
                <span>{cs.client} · {cs.tag}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4 group-hover:text-[#B896FF] transition-colors">
                {cs.title}
              </h3>

              <p className="text-sm text-zinc-300 leading-relaxed mb-6 max-w-2xl">
                {cs.strategy}
              </p>

              <div className="text-xs font-mono text-zinc-400 mb-6">
                <strong className="text-violet-300">Execution Flow:</strong> {cs.execution}
              </div>

              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] group-hover:bg-white text-xs font-bold uppercase tracking-wider text-zinc-200 group-hover:text-black border border-white/15 transition-all">
                <span>VIEW CASE STUDY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>

            <div className="lg:w-80 bg-black/40 border border-white/10 rounded-2xl p-6 flex flex-col justify-between shrink-0 [transform:translateZ(24px)] transition-transform duration-300">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-violet-400 block mb-2">
                  Challenge
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                  {cs.challenge}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400 block mb-1">
                  Engagement Status
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  {cs.results}
                </p>
              </div>
            </div>
          </TiltCard3D>
        ))}
      </div>
    </section>
  );
};
