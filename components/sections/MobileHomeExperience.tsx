'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  Video,
  Share2,
  Gem,
  Palette,
  Megaphone,
  TrendingUp,
  MonitorSmartphone,
  Film,
  Zap,
  LayoutGrid,
  ChevronDown,
} from 'lucide-react';
import {
  SERVICES_DATA,
  KEY_DIFFERENTIATORS,
  TARGET_INDUSTRIES,
  TRUSTED_CLIENTS,
  FEATURED_PROJECTS,
  CASE_STUDIES,
  SITE_CONTACT,
} from '@/data/siteData';

const SERVICE_SHORT_LABELS: Record<string, { label: string; blurb: string }> = {
  '01': { label: 'PRODUCTION', blurb: 'From concept to compelling visual content.' },
  '02': { label: 'PUBLISHING', blurb: 'Consistent publishing and community growth.' },
  '03': { label: 'BRAND STRATEGY', blurb: 'Build a distinctive brand that lasts.' },
  '04': { label: 'DESIGN', blurb: 'Visual systems and packaging design.' },
  '05': { label: 'CREATOR', blurb: 'Right creators and authentic reach.' },
  '06': { label: 'PAID MEDIA', blurb: 'Turn ad spend into measurable pipeline.' },
  '07': { label: 'WEB DEV', blurb: 'Digital flagships engineered to convert.' },
  '08': { label: 'COMMERCIAL', blurb: 'Cinema-grade storytelling for brands.' },
  '09': { label: 'CAMPAIGN', blurb: 'Sharp positioning and launch concepts.' },
  '10': { label: 'CONTENT', blurb: 'Platform-ready Reels, Posts, Carousels.' },
};

const PROJECT_TOP_GLOW: Record<string, string> = {
  'narchuvai-foods': 'glow-amber-top',
  'sri-pragyaa': 'glow-violet-top',
  'eththisai': 'glow-emerald-top',
  'china-india-business-bridge': 'glow-indigo-top',
};

const CLOSING_MARQUEE_ITEMS = [
  'BRAND STRATEGY',
  'VIDEO PRODUCTION',
  'CREATIVE DIRECTION',
  'PERFORMANCE MARKETING',
  'DIGITAL EXPERIENCES',
  'CREATIVE INFRASTRUCTURE',
] as const;

export function MobileHomeExperience() {
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);

  const handleDeckScroll = () => {
    const el = deckRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const nextDot = Math.min(3, Math.max(0, Math.round((el.scrollLeft / maxScroll) * 3)));
    setActiveDot(nextDot);
  };

  const scrollToDeckSegment = (dotIdx: number) => {
    const el = deckRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left: (maxScroll * dotIdx) / 3,
      behavior: 'smooth',
    });
  };

  const renderServiceWatermarkIcon = (num?: string) => {
    const cls = 'w-7 h-7 text-white/[0.1] absolute bottom-2 right-2 pointer-events-none';
    switch (num) {
      case '01':
        return <Video className={cls} aria-hidden="true" />;
      case '02':
        return <Share2 className={cls} aria-hidden="true" />;
      case '03':
        return <Gem className={cls} aria-hidden="true" />;
      case '04':
        return <Palette className={cls} aria-hidden="true" />;
      case '05':
        return <Megaphone className={cls} aria-hidden="true" />;
      case '06':
        return <TrendingUp className={cls} aria-hidden="true" />;
      case '07':
        return <MonitorSmartphone className={cls} aria-hidden="true" />;
      case '08':
        return <Film className={cls} aria-hidden="true" />;
      case '09':
        return <Zap className={cls} aria-hidden="true" />;
      case '10':
      default:
        return <LayoutGrid className={cls} aria-hidden="true" />;
    }
  };

  const activeSector = TARGET_INDUSTRIES[activeSectorIdx] || TARGET_INDUSTRIES[0];

  const renderClientLogo = (client: (typeof TRUSTED_CLIENTS)[number]) => {
    switch (client.name) {
      case 'Velve':
        return (
          <div className="flex items-center gap-1">
            <span className="text-sm font-bold tracking-tight text-white uppercase">
              VELVE
            </span>
            <span className="text-[9px] font-mono text-violet-400 border border-violet-500/30 px-1 py-0.5 rounded">
              SALON
            </span>
          </div>
        );
      case 'Eththisai':
        return (
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 inline-block shadow-[0_0_8px_#a78bfa]" />
            <span className="text-sm font-extrabold tracking-normal text-white">
              Eththisai
            </span>
          </div>
        );
      case 'Happy Break':
        return (
          <span className="text-sm font-black tracking-tight text-amber-200/90 lowercase">
            happy break.
          </span>
        );
      case 'Hair Mechanix':
        return (
          <span className="text-xs font-mono font-bold tracking-[0.16em] uppercase text-zinc-100">
            HAIR MECHANIX
          </span>
        );
      case 'SAS Fitness':
        return (
          <div className="flex items-center gap-1">
            <span className="text-sm font-black tracking-wider uppercase text-white">
              SAS
            </span>
            <span className="text-[10px] font-mono font-semibold tracking-widest text-emerald-400 uppercase">
              FITNESS
            </span>
          </div>
        );
      case 'Reybha Couture':
        return (
          <span className="text-sm font-serif font-bold tracking-widest uppercase text-white/95">
            REYBHA COUTURE
          </span>
        );
      case 'MRL solutions':
        return (
          <div className="flex items-center gap-1 font-mono">
            <span className="text-sm font-bold tracking-tight text-white">MRL</span>
            <span className="text-[11px] text-zinc-400 font-light">solutions</span>
          </div>
        );
      case 'Sri Pragyaa CA institute':
        return (
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold tracking-tight text-white">
              Sri Pragyaa
            </span>
            <span className="text-[9px] font-mono text-cyan-300 border border-cyan-500/30 px-1 py-0.5 rounded uppercase">
              CA Institute
            </span>
          </div>
        );
      case 'Narchuvai foods':
        return (
          <span className="text-sm font-serif font-bold tracking-normal text-amber-100/95">
            Narchuvai Foods
          </span>
        );
      case 'Studio madras':
        return (
          <span className="text-xs font-mono font-bold tracking-[0.18em] uppercase text-white/90">
            STUDIO MADRAS
          </span>
        );
      default:
        return (
          <span className="text-sm font-bold text-white">
            {client.label || client.name}
          </span>
        );
    }
  };

  return (
    <div className="w-full bg-[#080417] text-white overflow-x-hidden flex flex-col">
      {/* 1. Centered Post-Intro Hero Card (Pure Dark Glassmorphism) */}
      <section id="mobile-home-start" className="px-4 pt-5 pb-6">
        <div className="rounded-[24px] bg-white/[0.03] border border-white/[0.08] hero-top-glow p-5 text-center flex flex-col items-center gap-3">
          <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#A78BFA]">
            RYZEWORKS · A UNIT OF AINTRIX GLOBAL
          </span>
          <h2 className="text-[28px] leading-[34px] tracking-[-0.5px] font-bold text-white text-balance">
            Let’s Turn Your Brand Into Your Competitive Edge.
          </h2>
          <p className="text-[13px] leading-[19px] text-[#B0A7C3] text-pretty max-w-[310px]">
            {SITE_CONTACT.positioning}
          </p>

          <div className="w-full grid grid-cols-2 gap-2.5 pt-1.5">
            <Link
              href="/work"
              className="inline-flex items-center justify-center px-3 py-3 rounded-full bg-white/[0.04] border border-white/[0.14] text-white text-[11px] leading-[14px] font-semibold uppercase tracking-[0.8px] hover:bg-white/[0.08] transition-colors duration-150"
            >
              <span>EXPLORE WORK →</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-3 py-3 rounded-full bg-[#7042FF] text-white text-[11px] leading-[14px] font-semibold uppercase tracking-[0.8px] btn-glow-violet hover:opacity-95 transition-opacity duration-150"
            >
              <span>START PROJECT →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Continuous Scrolling Client Marquee (Matching Desktop TrustedBy) */}
      <section className="relative py-4 border-y border-white/[0.08] bg-[#0E0920]/40 overflow-hidden select-none">
        <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#080417] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#080417] to-transparent z-10 pointer-events-none" />

        <div className="px-4 text-center mb-2.5">
          <p className="text-[11px] leading-[14px] tracking-[0.8px] font-semibold uppercase text-[#B0A7C3]">
            TRUSTED BY BRANDS WE COLLABORATE WITH
          </p>
        </div>

        <div className="flex overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 opacity-80">
            {[...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex items-center justify-center shrink-0 px-1 whitespace-nowrap"
              >
                {renderClientLogo(client)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Compact 2.5-Up Horizontal Service Deck ("OUR 10 SERVICES") */}
      <section id="our-services" className="py-5 flex flex-col gap-2.5">
        <header className="px-4 flex flex-col gap-1">
          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#A78BFA]">
                {'// WHAT RYZEWORKS DOES'}
              </span>
              <h2 className="text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-white">
                OUR 10 SERVICES
              </h2>
            </div>
            <Link
              href="/services"
              className="text-[13px] leading-[16px] tracking-[0.5px] font-semibold text-[#A78BFA] hover:text-white shrink-0 transition-colors"
            >
              All 10 →
            </Link>
          </div>
          <p className="text-[13px] leading-[19px] text-[#B0A7C3] truncate">
            Ryzeworks is a creative branding and marketing company helping businesses turn presence into opportunity.
          </p>
          <details className="group">
            <summary className="cursor-pointer list-none text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#A78BFA] inline-flex items-center gap-1">
              <span className="group-open:hidden">+ Read full company overview</span>
              <span className="hidden group-open:inline">− Hide full company overview</span>
            </summary>
            <div className="pt-1.5 space-y-1.5 text-[13px] leading-[19px] text-[#B0A7C3] text-pretty">
              <p>
                Ryzeworks is a creative branding and marketing company that helps businesses build distinctive brands and turn their market presence into measurable business opportunities. We combine strategic brand development, creative direction, content strategy, cinematic visual production and performance-driven marketing to shape how brands look, communicate, connect with their audiences and convert attention into enquiries and customers.
              </p>
              <p>
                From establishing a compelling brand identity to creating high-impact content and executing strategic marketing campaigns, we bring every creative and marketing element together with one objective: building brands that stand apart and drive business growth.
              </p>
            </div>
          </details>
        </header>

        <div
          id="services-deck"
          ref={deckRef}
          onScroll={handleDeckScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 px-4 no-scrollbar scroll-pl-4"
        >
          {SERVICES_DATA.map((service) => {
            const num = service.num || '01';
            const meta = SERVICE_SHORT_LABELS[num] || {
              label: (service.category || service.group).toUpperCase(),
              blurb: service.tagline,
            };
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="relative w-[148px] shrink-0 snap-start rounded-[16px] bg-white/[0.03] border border-white/[0.08] hover:border-[#7042FF]/50 p-3 flex flex-col justify-between gap-3 overflow-hidden transition-colors duration-150"
              >
                <div className="flex flex-col gap-1.5 relative z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded-[6px] bg-[#7042FF] text-white font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold tabular-nums">
                      {num}
                    </span>
                    <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#A78BFA] truncate">
                      {meta.label}
                    </span>
                  </div>
                  <h3 className="text-[13px] leading-[16px] tracking-[0.5px] font-semibold text-white">
                    {service.name}
                  </h3>
                  <p className="text-[13px] leading-[19px] text-[#B0A7C3] line-clamp-2">
                    {meta.blurb}
                  </p>
                </div>
                {renderServiceWatermarkIcon(num)}
                <span className="relative z-10 text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#A78BFA]">
                  Explore →
                </span>
              </Link>
            );
          })}
        </div>

        {/* 4 Small Pagination Dots */}
        <div
          id="deck-dots"
          className="flex items-center justify-center gap-1.5"
          aria-label="Services deck pagination"
        >
          {[0, 1, 2, 3].map((dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => scrollToDeckSegment(dotIdx)}
              aria-label={`View services segment ${dotIdx + 1}`}
              className="p-0.5"
            >
              <span
                className={
                  activeDot === dotIdx
                    ? 'block w-4 h-1.5 rounded-full bg-[#7042FF] transition-all duration-150'
                    : 'block w-1.5 h-1.5 rounded-full bg-white/[0.25] transition-all duration-150'
                }
              />
            </button>
          ))}
        </div>
      </section>

      {/* 4. Typographic & Gradient Editorial Cards ("FEATURED WORK") */}
      <section id="featured-work" className="py-5 flex flex-col gap-2.5">
        <header className="px-4 flex items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#A78BFA]">
              {'// SELECTED PROJECTS'}
            </span>
            <h2 className="text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-white">
              FEATURED WORK
            </h2>
          </div>
          <Link
            href="/work"
            className="text-[13px] leading-[16px] tracking-[0.5px] font-semibold text-[#A78BFA] hover:text-white shrink-0 transition-colors"
          >
            View All →
          </Link>
        </header>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 px-4 no-scrollbar scroll-pl-4">
          {FEATURED_PROJECTS.map((project) => {
            const topGlow = PROJECT_TOP_GLOW[project.slug] || 'glow-violet-top';
            return (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className={`w-[165px] shrink-0 snap-start rounded-[16px] bg-white/[0.03] border border-white/[0.08] hover:border-[#7042FF]/50 ${topGlow} p-3.5 flex flex-col justify-between gap-4 transition-colors duration-150`}
              >
                <div className="flex flex-col gap-2">
                  <span className="self-start px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-white">
                    {project.industry}
                  </span>
                  <h3 className="text-[17px] leading-[23px] tracking-[-0.1px] font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="text-[13px] leading-[19px] text-[#B0A7C3] line-clamp-2">
                    {project.category}
                  </p>
                </div>
                <span className="text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#A78BFA]">
                  {project.linkText}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Ultra-Slim Accordion List ("THE RYZEWORKS ADVANTAGE") */}
      <section className="py-5 px-4 flex flex-col gap-2.5">
        <header className="flex flex-col gap-0.5">
          <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#A78BFA]">
            {'// WHY RYZEWORKS'}
          </span>
          <h2 className="text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-white">
            THE RYZEWORKS ADVANTAGE
          </h2>
        </header>

        <div className="flex flex-col gap-1.5">
          {KEY_DIFFERENTIATORS.map((diff, idx) => (
            <details
              key={diff.num}
              name="pure-advantage"
              open={idx === 0}
              className="group rounded-[12px] bg-white/[0.03] border border-white/[0.08] px-3 py-2"
            >
              <summary className="flex items-center justify-between gap-2 cursor-pointer list-none min-h-6">
                <div className="flex items-center gap-2.5">
                  <span className="px-1.5 py-0.5 rounded-[6px] bg-[#7042FF] text-white font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold tabular-nums">
                    {diff.num}
                  </span>
                  <span className="text-[13px] leading-[16px] tracking-[0.5px] font-semibold text-white">
                    {diff.title}
                  </span>
                </div>
                <ChevronDown
                  className="w-[18px] h-[18px] shrink-0 text-[#B0A7C3] transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-2 pl-9 text-[13px] leading-[19px] text-[#B0A7C3]">
                {diff.desc}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* 6. Interactive Industry Pills + Compact Glass Card ("TARGET SECTORS") */}
      <section className="py-5 flex flex-col gap-2.5">
        <header className="px-4 flex flex-col gap-0.5">
          <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#A78BFA]">
            {'// TARGET SECTORS'}
          </span>
          <h2 className="text-[20px] leading-[26px] tracking-[-0.25px] font-bold text-white">
            Built for Ambitious Brands Across Industries
          </h2>
        </header>

        <div id="industry-bar" className="flex overflow-x-auto gap-1.5 px-4 no-scrollbar">
          {TARGET_INDUSTRIES.map((sector, idx) => {
            const isActive = idx === activeSectorIdx;
            return (
              <button
                key={sector.name}
                type="button"
                onClick={() => setActiveSectorIdx(idx)}
                className={
                  isActive
                    ? 'shrink-0 px-3 py-1.5 rounded-full bg-[#7042FF] text-white text-[11px] leading-[14px] tracking-[0.8px] font-semibold transition-colors duration-150'
                    : 'shrink-0 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[#B0A7C3] hover:text-white text-[11px] leading-[14px] tracking-[0.8px] font-semibold transition-colors duration-150'
                }
              >
                {sector.name}
              </button>
            );
          })}
        </div>

        <article className="mx-4 rounded-[16px] bg-white/[0.03] border border-white/[0.08] p-4 flex flex-col gap-1.5">
          <h3 className="text-[13px] leading-[16px] tracking-[0.5px] font-semibold uppercase text-[#A78BFA]">
            {activeSector.name.toUpperCase()}
          </h3>
          <p className="text-[13px] leading-[19px] text-[#B0A7C3] text-pretty">
            {activeSector.desc} We partner with startups, entrepreneurs, founders and established brands looking to strengthen market positioning and generate consistent business opportunities.
          </p>
        </article>
      </section>

      {/* 7. Compact Case Study Card ("STRATEGY IN ACTION") */}
      <section id="case-studies" className="py-5 flex flex-col gap-2.5">
        <header className="px-4 flex items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#A78BFA]">
              {'// CASE STUDIES'}
            </span>
            <h2 className="text-[24px] leading-[30px] tracking-[-0.4px] font-bold text-white">
              STRATEGY IN ACTION
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="text-[13px] leading-[16px] tracking-[0.5px] font-semibold text-[#A78BFA] hover:text-white shrink-0 transition-colors"
          >
            View All →
          </Link>
        </header>

        {CASE_STUDIES.map((cs) => (
          <article
            key={cs.id}
            className="mx-4 rounded-[16px] bg-white/[0.03] border border-white/[0.08] glow-amber-top p-4 flex flex-col gap-2.5"
          >
            <span className="self-start px-2.5 py-0.5 rounded-full bg-[#7042FF]/20 border border-[#A78BFA]/30 text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#A78BFA]">
              {cs.client} · {cs.tag}
            </span>
            <h3 className="text-[17px] leading-[23px] tracking-[-0.1px] font-semibold text-white text-balance">
              {cs.title}
            </h3>
            <p className="text-[13px] leading-[19px] text-[#B0A7C3] text-pretty">
              {cs.strategy}
            </p>
            <details className="group">
              <summary className="cursor-pointer list-none text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#A78BFA]">
                Execution flow &amp; status ▾
              </summary>
              <div className="pt-2 flex flex-col gap-1 border-t border-white/[0.06] mt-2">
                <p className="text-[13px] leading-[19px] text-white">
                  {cs.execution}
                </p>
                <p className="text-[13px] leading-[19px] text-[#B0A7C3]">
                  {cs.results}
                </p>
              </div>
            </details>
            <Link
              href={`/case-studies/${cs.slug}`}
              className="w-full mt-1 inline-flex items-center justify-center py-3 px-4 rounded-full bg-white/[0.04] border border-white/[0.14] text-white text-[11px] leading-[14px] tracking-[0.8px] font-semibold uppercase hover:bg-white/[0.08] transition-colors"
            >
              VIEW CASE STUDY →
            </Link>
          </article>
        ))}
      </section>

      {/* 8. Horizontal Split Conversion Banner */}
      <section className="py-3 border-y border-white/[0.08] bg-[#0E0920]/40 overflow-hidden">
        <div className="animate-marquee flex items-center gap-3 opacity-70">
          {[...CLOSING_MARQUEE_ITEMS, ...CLOSING_MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-white whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#A78BFA]" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </section>

      <section id="discovery-call" className="px-4 py-5">
        <div className="rounded-[24px] border border-white/[0.12] nebula-banner p-4 flex items-center justify-between gap-3">
          <h2 className="min-w-0 text-[20px] leading-[26px] tracking-[-0.25px] font-bold text-white text-balance">
            LET’S TURN YOUR BRAND INTO YOUR <span className="text-[#A78BFA]">EDGE.</span>
          </h2>
          <div className="shrink-0 flex flex-col items-end gap-1.5">
            <Link
              href="/contact"
              className="px-3.5 py-2 rounded-full bg-[#7042FF] text-white text-[11px] leading-[14px] tracking-[0.8px] font-semibold uppercase btn-glow-violet whitespace-nowrap hover:opacity-95 transition-opacity"
            >
              START YOUR PROJECT →
            </Link>
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="font-mono text-[11px] leading-[14px] tracking-[0.5px] font-semibold text-[#B0A7C3] hover:text-white"
            >
              {SITE_CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MobileHomeExperience;
