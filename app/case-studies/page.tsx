import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { CaseStudyTicket } from "@/components/sections/CaseStudyTicket";
import { CASE_STUDIES } from "@/data/siteData";
import { createClient } from "@/lib/supabase/server";
import { Sparkles } from "lucide-react";

export const revalidate = 3600;

export const metadata = {
  title: "Case Studies & Client Narratives | Ryzeworks",
  description: "Deep dives into brand strategy, storytelling, and execution at Ryzeworks."
};

export default async function CaseStudiesPage() {
  let caseStudies = CASE_STUDIES;

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("case_studies")
        .select(`
          id,
          slug,
          client,
          title,
          headline,
          challenge,
          strategy,
          execution,
          results,
          accent_color,
          hero_image,
          tag,
          projects (
            id,
            title,
            slug,
            industry
          )
        `)
        .eq("status", "published")
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        caseStudies = data.map((cs: any) => ({
          id: cs.id,
          slug: cs.slug,
          client: cs.client,
          title: cs.title,
          headline: cs.headline ?? "",
          challenge: cs.challenge,
          strategy: cs.strategy,
          execution: cs.execution,
          results: cs.results,
          accentColor: cs.accent_color,
          image: cs.hero_image,
          tag: cs.tag
        }));
      }
    }
  } catch (err) {
    console.warn("Supabase case studies fallback:", err);
  }
  return (
    <main className="min-h-[calc(100vh-80px)] bg-transparent text-zinc-100 overflow-x-hidden relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <section className="pt-36 pb-24 max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-[11px] font-mono text-[#B896FF] uppercase tracking-widest mb-3 font-medium flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#B896FF]" />
            BRAND STORYTELLING &amp; STRATEGY
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-[-0.01em] [word-spacing:0.1em] text-white mb-6">
            Deep dives into strategy, storytelling and execution.
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-2xl">
            How Ryzeworks translates brand heritage, positioning, and audience insight into cohesive content and visual execution.
          </p>
        </div>

        {/* Case Studies Ticket Stack */}
        <div className="space-y-10 mb-20">
          {caseStudies.map((cs, idx) => (
            <CaseStudyTicket key={cs.id} caseStudy={cs} index={idx} />
          ))}
        </div>
      </section>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}
