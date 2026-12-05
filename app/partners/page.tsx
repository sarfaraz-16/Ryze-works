import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { PARTNERSHIP_INFO } from "@/data/siteData";
import { Handshake, Sparkles, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Partnerships | Ryzeworks",
  description:
    "Creative, production, technology delivery, and strategic project partnerships with Ryzeworks."
};

export default function PartnersPage() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-transparent text-zinc-100 overflow-x-hidden relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <section className="pt-36 pb-24 max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            PARTNERSHIPS &amp; COLLABORATIONS
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Collaborate With Ryzeworks
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            {PARTNERSHIP_INFO.intro}
          </p>
        </div>

        {/* Partnership Types */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
          {PARTNERSHIP_INFO.types.map((type, idx) => (
            <div
              key={type}
              className="bg-[#0B0813]/75 backdrop-blur-2xl border border-white/10 hover:border-violet-500/40 rounded-2xl p-6 sm:p-7 transition-all flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 flex items-center justify-center shrink-0">
                <Handshake className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-violet-400 uppercase tracking-widest block mb-1">
                  {`0${idx + 1} // PARTNERSHIP TRACK`}
                </span>
                <h2 className="text-lg font-bold text-white">{type}</h2>
              </div>
            </div>
          ))}
        </div>

        {/* Eligibility & Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="bg-[#0B0813]/70 border border-white/10 rounded-3xl p-7 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs text-violet-400 uppercase tracking-wider mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>Eligibility</span>
            </div>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {PARTNERSHIP_INFO.eligibility}
            </p>
          </div>

          <div className="bg-[#0B0813]/70 border border-white/10 rounded-3xl p-7 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs text-violet-400 uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Collaboration Scope</span>
            </div>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {PARTNERSHIP_INFO.benefits}
            </p>
          </div>
        </div>

        {/* Partnership Process */}
        <div className="mb-14">
          <div className="mb-6">
            <span className="font-mono text-xs text-violet-400 uppercase tracking-widest block mb-1">
              WORKFLOW
            </span>
            <h2 className="text-2xl font-bold text-white">Partnership Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PARTNERSHIP_INFO.process.map((step, idx) => (
              <div
                key={step}
                className="bg-[#0B0813]/70 border border-white/10 rounded-2xl p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-[#B896FF]">0{idx + 1}</span>
                  <CheckCircle2 className="w-4 h-4 text-violet-400" />
                </div>
                <p className="text-sm font-semibold text-white capitalize">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <div className="max-w-2xl mx-auto bg-[#0B0813]/80 backdrop-blur-2xl border border-white/10 hover:border-violet-500/30 rounded-3xl p-8 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative overflow-hidden text-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-violet-600/15 blur-[100px] rounded-full -z-10 pointer-events-none" />
          <h2 className="text-2xl font-bold text-white mb-2 relative z-10">
            Interested in Collaborating?
          </h2>
          <p className="text-sm text-zinc-300 mb-6 max-w-md mx-auto relative z-10">
            Submit your capabilities or partnership proposal through our official contact form.
          </p>
          <div className="flex justify-center relative z-10">
            <Link
              href={PARTNERSHIP_INFO.ctaHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all group cursor-pointer"
            >
              <span>{PARTNERSHIP_INFO.ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}
