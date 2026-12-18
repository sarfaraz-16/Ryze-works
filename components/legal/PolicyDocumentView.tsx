import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Mail, ShieldCheck } from "lucide-react";

export interface PolicySection {
  title: string;
  paragraphs: React.ReactNode[];
}

interface PolicyDocumentViewProps {
  badge: string;
  title: string;
  lastUpdated: string;
  intro: React.ReactNode;
  sections: PolicySection[];
  footerNote?: React.ReactNode;
}

/** Shared cosmic-obsidian legal document shell for Ryzeworks policy pages. */
export function PolicyDocumentView({
  badge,
  title,
  lastUpdated,
  intro,
  sections,
  footerNote,
}: PolicyDocumentViewProps) {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#030014]/40 text-zinc-100 overflow-x-clip relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <section className="pt-28 md:pt-32 pb-20 md:pb-24 max-w-4xl mx-auto px-4 md:px-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-6">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{badge}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-4">
          {title}
        </h1>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-400 mb-8 md:mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
          <span>Last updated: {lastUpdated}</span>
        </div>

        <div className="bg-[#0B0813]/75 md:bg-[#0B0813]/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-10 md:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative overflow-hidden space-y-8 md:space-y-10 text-left">
          <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent pointer-events-none" />

          <p className="text-sm sm:text-lg text-zinc-200 leading-relaxed font-sans pb-6 md:pb-8 border-b border-white/10">
            {intro}
          </p>

          {sections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h2 className="text-lg sm:text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4A5FF] shadow-[0_0_8px_rgba(196,165,255,0.8)] shrink-0" />
                <span>{section.title}</span>
              </h2>
              <div className="space-y-3">
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {footerNote && (
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-zinc-300">
              <div className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C4A5FF] shrink-0" />
                <span>{footerNote}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-zinc-400">
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/cookie-policy" className="hover:text-white transition-colors">
                  Cookies
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
