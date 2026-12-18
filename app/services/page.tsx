import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { SERVICES_DATA, TARGET_INDUSTRIES } from "@/data/siteData";
import { createClient } from "@/lib/supabase/server";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

export const revalidate = 3600;

export const metadata = {
  title: "Services & Capabilities | Ryzeworks",
  description: "Explore Ryzeworks creative, branding, marketing, video production, and website building services."
};

export default async function ServicesPage() {
  let services = SERVICES_DATA;

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("status", "published")
        .order("display_order", { ascending: true });

      if (!error && data && data.length > 0) {
        services = data.map((s) => {
          const fallback = SERVICES_DATA.find((item) => item.slug === s.slug);
          return {
            ...(fallback || {}),
            id: s.id,
            slug: s.slug,
            name: s.name,
            tagline: s.tagline || fallback?.tagline || "",
            group: s.group_name || s.group || fallback?.group || "Strategy",
            icon: s.icon || fallback?.icon || "Sparkles",
            description: s.description,
            deliverables: s.deliverables || fallback?.deliverables || []
          };
        });
      }
    }
  } catch (err) {
    console.warn("Supabase services fetch fallback:", err);
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#030014]/40 text-zinc-100 overflow-x-clip relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.22),transparent)] pointer-events-none" />

      <section className="pt-24 pb-12 md:pt-36 md:pb-24 max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-8 sm:mb-12 md:mb-16">
          <div className="text-[11px] font-mono text-[#B896FF] uppercase tracking-widest mb-2.5 md:mb-3 font-medium flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#B896FF]" />
            OUR SERVICES &amp; CAPABILITIES
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-[-0.01em] [word-spacing:0.1em] text-white mb-4 md:mb-6">
            Connecting creativity with commercial impact.
          </h1>
          <p className="text-xs sm:text-base text-zinc-300 font-normal leading-relaxed max-w-2xl mb-6">
            We combine strategy, creativity, content and execution to help brands build a stronger presence, connect with their audience and turn attention into opportunity.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wider text-white bg-white/[0.06] border border-[#C4A5FF]/35 hover:bg-[#7042FF] hover:border-[#7042FF] transition-all"
          >
            <span>Explore Packages &amp; Cost Estimator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 10 Services Detailed Grid */}
        <div className="mb-10 md:mb-20">
          <div className="flex items-end justify-between mb-5 md:mb-8 pb-3 md:pb-4 border-b border-white/10">
            <div>
              <span className="font-mono text-[10px] md:text-xs text-violet-400 uppercase tracking-widest block mb-1">
                SERVICE DIRECTORY
              </span>
              <h2 className="text-xl sm:text-3xl font-bold text-white">
                10 Core Delivery Capabilities
              </h2>
            </div>
            <span className="text-[11px] md:text-xs font-mono text-zinc-400 shrink-0">
              {services.length} Practices
            </span>
          </div>

          {/* Mobile-only Compact Cards (< md) matching existing services palette & background */}
          <div className="grid grid-cols-1 min-[440px]:grid-cols-2 gap-3 md:hidden">
            {services.map((item, idx) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group bg-[#0B0813]/85 border border-white/10 hover:border-violet-500/30 rounded-2xl p-3.5 flex flex-col justify-between transition-colors h-full"
              >
                <div>
                  <span className="block font-mono text-[10px] text-violet-400 font-bold uppercase tracking-wider mb-1.5">
                    {item.num || String(idx + 1).padStart(2, "0")} {"//"} {item.category || item.group}
                  </span>
                  <h3 className="text-[15px] leading-[19px] font-bold text-white group-hover:text-violet-200 transition-colors mb-1">
                    {item.name}
                  </h3>
                  <p className="text-[11px] leading-[15px] text-violet-300 font-medium line-clamp-1 mb-1.5">
                    {item.tagline}
                  </p>
                  <p className="text-[12px] leading-[16px] text-zinc-400 line-clamp-2 mb-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-semibold text-violet-400 group-hover:text-violet-300">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop Grid (>= md, untouched) */}
          <div className="hidden md:grid md:grid-cols-2 gap-6">
            {services.map((item, idx) => (
              <div
                key={item.slug}
                className="bg-[#0B0813]/70 backdrop-blur-xl border border-white/10 hover:border-violet-500/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 font-mono text-xs text-zinc-400">
                    <span className="text-violet-400 font-bold">
                      {item.num || String(idx + 1).padStart(2, "0")} {"//"} {item.category || item.group}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-xs text-violet-300 font-medium mb-3">{item.tagline}</p>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-5">
                    {item.description}
                  </p>
                  {item.deliverables && item.deliverables.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.deliverables.map((d) => (
                        <span
                          key={d}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <Link
                    href="/contact"
                    className="text-xs text-zinc-400 hover:text-white transition-colors"
                  >
                    Discuss Your Project
                  </Link>
                  <Link
                    href={`/services/${item.slug}`}
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Industries */}
        <div className="rounded-2xl md:rounded-3xl bg-[#0B0813]/75 md:bg-[#0B0813]/70 md:backdrop-blur-xl border border-white/10 p-4 sm:p-8 md:p-12 mb-10 md:mb-20">
          <div className="max-w-2xl mb-4 md:mb-8">
            <span className="text-[10px] md:text-xs font-mono text-violet-400 uppercase tracking-wider block mb-1.5 md:mb-2">
              SECTOR EXPERTISE
            </span>
            <h2 className="text-xl sm:text-3xl font-bold text-white mb-2 md:mb-3">
              Specialized Industry Knowledge
            </h2>
            <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
              We are particularly suited to businesses that recognize the importance of strategic branding, quality creative communication, and consistent marketing.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[440px]:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-4">
            {TARGET_INDUSTRIES.map((ind) => (
              <div
                key={ind.name}
                className="p-3 md:p-5 rounded-xl md:rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-violet-500/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-violet-400 shrink-0" />
                  <h4 className="text-xs md:text-sm font-bold text-white">{ind.name}</h4>
                </div>
                <p className="text-[11px] md:text-xs text-zinc-400 leading-snug md:leading-relaxed pl-5.5 md:pl-6 line-clamp-2 md:line-clamp-none">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Consulting Advisory Card */}
        <div className="relative rounded-2xl md:rounded-3xl bg-[#0B0813]/75 md:bg-[#0B0813]/70 md:backdrop-blur-xl border border-white/10 hover:border-violet-500/30 p-5 sm:p-8 md:p-12 text-center flex flex-col items-center shadow-2xl shadow-black/60 overflow-hidden transition-all">
          <div className="absolute inset-0 pointer-events-none rounded-2xl md:rounded-3xl bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(139,92,246,0.15),transparent)] z-0" />

          <div className="relative z-10 max-w-2xl flex flex-col items-center">
            <h2 className="text-lg sm:text-3xl font-bold tracking-tight text-white mb-2 md:mb-3 leading-snug">
              Ready to turn your brand into your competitive edge?
            </h2>
            <p className="text-xs sm:text-base text-zinc-300 font-normal mb-5 md:mb-8 leading-relaxed">
              Schedule a strategic discovery briefing with Ryzeworks to map your brand, content, and growth trajectory.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5 md:gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 md:px-6 md:py-3 rounded-xl text-[11px] md:text-xs font-semibold tracking-wider text-white bg-violet-600 hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all"
              >
                <span>Let&apos;s Turn Your Brand Into Your Competitive Edge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-4 py-2.5 md:px-6 md:py-3 rounded-xl text-[11px] md:text-xs font-semibold tracking-wider text-zinc-200 bg-white/[0.05] border border-white/10 hover:border-[#C4A5FF]/40 hover:bg-white/[0.08] transition-all"
              >
                <span>View Pricing &amp; Estimator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-4 py-2.5 md:px-6 md:py-3 rounded-xl text-[11px] md:text-xs font-semibold tracking-wider text-zinc-200 bg-white/[0.05] border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all"
              >
                <span>Explore Our Creative Work</span>
                <Sparkles className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}

