import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Sparkles, ShieldCheck, Zap, Globe2, Compass, ArrowRight, Award, Building2, MapPin } from "lucide-react";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import { SITE_CONTACT } from "@/data/siteData";

export const metadata = {
  title: "About Us | Ryzeworks — Vision Into Influence",
  description: "Ryzeworks is a creative branding and marketing company transforming business visions into distinctive, memorable brands. A unit of AINTRIX Global Pvt. Ltd."
};

export default function AboutPage() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-transparent text-zinc-100 overflow-x-clip relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <section className="pt-24 pb-10 md:pt-36 md:pb-24 max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 md:py-1.5 rounded-full text-[11px] md:text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-4 md:mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          ABOUT RYZEWORKS
        </div>

        <h1 className="text-[28px] leading-[1.15] sm:text-6xl font-extrabold text-white tracking-tight mb-4 md:mb-6">
          Vision Into Influence.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-300">
            Creativity Into Distinction.
          </span>
        </h1>

        <p className="text-sm sm:text-xl text-zinc-300 max-w-3xl leading-relaxed font-sans mb-3 md:mb-8">
          Ryzeworks is a creative branding and marketing company built on the belief that every brand deserves to be distinctive, meaningful, and impossible to overlook.
        </p>

        <p className="text-xs sm:text-lg text-zinc-400 max-w-3xl leading-relaxed font-sans mb-8 md:mb-16">
          Through strategic branding, purposeful content, compelling visual storytelling, and insight-driven marketing, we help businesses establish a powerful identity, stand apart in their markets, and create lasting impressions.
        </p>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-8 mb-8 md:mb-16">
          <TiltCard3D className="bg-[#0B0813]/80 md:bg-[#0B0813]/70 md:backdrop-blur-xl border border-white/10 hover:border-violet-500/40 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 transition-[border-color,box-shadow] duration-300 relative group overflow-hidden shadow-2xl h-full flex flex-col">
            <div className="absolute -inset-px rounded-2xl md:rounded-3xl bg-gradient-to-b from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300" />
            <div className="flex items-center gap-3 md:block mb-2.5 md:mb-0">
              <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-300 flex items-center justify-center md:mb-6 group-hover:scale-110 group-hover:border-violet-500/40 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all relative z-10 shrink-0">
                <Zap className="w-4 h-4 md:w-6 md:h-6" />
              </div>
              <h2 className="text-base md:text-xl font-bold text-white md:mb-3">Strategic Clarity</h2>
            </div>
            <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
              We understand a brand&apos;s vision, positioning, audience, and market before developing creative and marketing strategies that bring its identity to life.
            </p>
          </TiltCard3D>

          <TiltCard3D className="bg-[#0B0813]/80 md:bg-[#0B0813]/70 md:backdrop-blur-xl border border-white/10 hover:border-violet-500/40 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 transition-[border-color,box-shadow] duration-300 relative group overflow-hidden shadow-2xl h-full flex flex-col">
            <div className="absolute -inset-px rounded-2xl md:rounded-3xl bg-gradient-to-b from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300" />
            <div className="flex items-center gap-3 md:block mb-2.5 md:mb-0">
              <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-300 flex items-center justify-center md:mb-6 group-hover:scale-110 group-hover:border-violet-500/40 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all relative z-10 shrink-0">
                <ShieldCheck className="w-4 h-4 md:w-6 md:h-6" />
              </div>
              <h2 className="text-base md:text-xl font-bold text-white md:mb-3">Cinematic Production</h2>
            </div>
            <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
              From building cohesive visual systems to producing cinematic-quality content, we ensure every creative output serves a clear, measurable brand objective.
            </p>
          </TiltCard3D>

          <TiltCard3D className="bg-[#0B0813]/80 md:bg-[#0B0813]/70 md:backdrop-blur-xl border border-white/10 hover:border-violet-500/40 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 transition-[border-color,box-shadow] duration-300 relative group overflow-hidden shadow-2xl h-full flex flex-col">
            <div className="absolute -inset-px rounded-2xl md:rounded-3xl bg-gradient-to-b from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300" />
            <div className="flex items-center gap-3 md:block mb-2.5 md:mb-0">
              <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-300 flex items-center justify-center md:mb-6 group-hover:scale-110 group-hover:border-violet-500/40 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all relative z-10 shrink-0">
                <Compass className="w-4 h-4 md:w-6 md:h-6" />
              </div>
              <h2 className="text-base md:text-xl font-bold text-white md:mb-3">Insight-Driven Growth</h2>
            </div>
            <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
              Exceptional branding is about creating recognition, establishing trust, and shaping perception to build connections that endure.
            </p>
          </TiltCard3D>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-8 mb-8 md:mb-16">
          <div className="bg-[#0B0813]/80 md:bg-[#0B0813]/70 md:backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] md:text-xs text-violet-400 uppercase tracking-wider mb-2 md:mb-4">
              <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>OUR MISSION</span>
            </div>
            <h3 className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-4">
              Redefining Creative Standards
            </h3>
            <p className="text-xs sm:text-base text-zinc-300 leading-relaxed">
              To redefine creative standards, challenge conventions, build distinctive brands and drive meaningful business impact while empowering creative talent and creating opportunities for the next generation.
            </p>
          </div>

          <div className="bg-[#0B0813]/80 md:bg-[#0B0813]/70 md:backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] md:text-xs text-violet-400 uppercase tracking-wider mb-2 md:mb-4">
              <Globe2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>OUR VISION</span>
            </div>
            <h3 className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-4">
              Building Creative Infrastructure
            </h3>
            <p className="text-xs sm:text-base text-zinc-300 leading-relaxed">
              To reshape India&apos;s creative landscape by building a pioneering Creative Infrastructure that challenges conventions, sets new benchmarks in creative excellence, transforms brand experiences and unlocks limitless opportunities for emerging creative talent.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-10 md:mb-20">
          <div className="text-center max-w-2xl mx-auto mb-5 md:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] md:text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-2 md:mb-3">
              EXCELLENCE WITHOUT COMPROMISE
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Our 8 Guiding Values</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
            {[
              { num: "01", title: "Think Beyond Convention", desc: "Challenging traditional approaches to introduce fresh, unexpected perspectives." },
              { num: "02", title: "Ownership in Everything", desc: "Taking full accountability for creative quality, timeline discipline, and results." },
              { num: "03", title: "Integrity Over Convenience", desc: "Honest strategy, truthful metrics, and principled partnerships over shortcuts." },
              { num: "04", title: "People Before Hierarchy", desc: "Championing talent, open collaboration, and creative voices at every level." },
              { num: "05", title: "Create With Purpose", desc: "Ensuring every asset, frame, and campaign serves an intentional brand outcome." },
              { num: "06", title: "Courage to Create Differently", desc: "Daring to break visual clichés and stand out in crowded markets." },
              { num: "07", title: "Grow Through Learning", desc: "Relentlessly mastering cutting-edge craft, modern tools, and strategic insight." },
              { num: "08", title: "Collective Progress", desc: "Elevating clients, teams, and the larger creative ecosystem together." },
            ].map((val) => (
              <div key={val.num} className="p-3.5 md:p-6 rounded-xl md:rounded-2xl bg-[#0B0813]/75 md:bg-[#0B0813]/60 border border-white/10 hover:border-violet-500/30 transition-all flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] md:text-xs text-violet-400 block mb-1 md:mb-2">{val.num}</span>
                  <h4 className="text-xs sm:text-sm md:text-base font-bold text-white mb-1 md:mb-2 leading-snug">{val.title}</h4>
                  <p className="text-[11px] md:text-xs text-zinc-400 leading-snug md:leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Governance & Leadership Card */}
        <div className="bg-[#0B0813]/85 md:bg-[#0B0813]/80 md:backdrop-blur-2xl border border-white/10 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 mb-8 md:mb-16 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] md:text-xs text-violet-400 uppercase tracking-wider mb-2 md:mb-3">
                <Building2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>Corporate Identity &amp; Structure</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-bold text-white mb-2.5 md:mb-4">
                A Unit of AINTRIX Global Pvt. Ltd.
              </h2>
              <p className="text-xs md:text-sm text-zinc-300 leading-relaxed mb-3 md:mb-4">
                Established in 2025, Ryzeworks operates as the creative and brand innovation arm of AINTRIX Global Pvt. Ltd., headquartered in Chennai, Tamil Nadu.
              </p>
              <div className="space-y-1.5 md:space-y-2 text-[11px] md:text-xs text-zinc-400 font-mono">
                <div><strong className="text-white">Leadership:</strong> Shanmuga Priya G — Director, CEO</div>
                <div><strong className="text-white">Founded:</strong> 2025</div>
                <div><strong className="text-white">Headquarters:</strong> Mandaveli, Chennai, Tamil Nadu - 600028</div>
              </div>
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-xl md:rounded-2xl p-4 md:p-6">
              <div className="flex items-center gap-3 mb-3 md:mb-4">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center font-bold font-mono text-sm">
                  SP
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-bold text-white">Shanmuga Priya G</h3>
                  <span className="text-[11px] md:text-xs text-violet-400 font-mono">Director, CEO — Ryzeworks</span>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                &ldquo;At RYZE Works, we bring together people, ideas and creativity to challenge conventions, raise creative standards and build brands that command attention and distinction.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Studio Info */}
        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-violet-600/15 blur-[100px] rounded-full -z-10 pointer-events-none" />
          <div className="bg-[#0B0813]/85 md:bg-[#0B0813]/80 md:backdrop-blur-2xl border border-white/10 hover:border-violet-500/30 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6 mb-4 md:mb-16">
            <div className="relative z-10">
              <div className="flex items-center gap-2 font-mono text-[11px] md:text-xs font-medium text-violet-400 uppercase tracking-wider mb-2 md:mb-3">
                <Globe2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span>Chennai Studio &amp; Global Operations</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-bold text-white mb-2 md:mb-3 tracking-[-0.01em]">
                Mandaveli, Chennai
              </h2>
              <a
                href={SITE_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-base text-zinc-300 hover:text-violet-300 font-normal max-w-md leading-relaxed block transition-colors underline decoration-white/20 hover:decoration-violet-400 underline-offset-4"
              >
                93/50, Ramakrishna Mutt Rd, Mandaveli, Chennai - 600028, Tamil Nadu.
              </a>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Serving emerging brands, founders, and global enterprises.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 relative z-10">
              <a
                href={SITE_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 md:px-5 md:py-3 rounded-xl text-xs md:text-sm font-medium text-violet-200 bg-white/[0.04] border border-white/15 hover:border-violet-400/50 hover:bg-violet-500/10 transition-all"
              >
                <MapPin className="w-4 h-4 text-violet-400" />
                <span>Open in Maps</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-xl text-xs md:text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all"
              >
                <span>Connect With Us</span>
                <ArrowRight className="w-4 h-4" />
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
