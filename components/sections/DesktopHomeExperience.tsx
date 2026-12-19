'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Brain,
  Gem,
  Clapperboard,
  PenLine,
  BarChart3,
  Lightbulb,
  Play,
  Layers,
  Award,
  Users,
  TrendingUp,
  Code2,
  Target,
} from 'lucide-react';
import { ServiceRevealCard } from '@/components/ui/ServiceRevealCard';
import {
  SERVICES_DATA,
  KEY_DIFFERENTIATORS,
  TARGET_INDUSTRIES,
  TRUSTED_CLIENTS,
  FEATURED_PROJECTS,
  CASE_STUDIES,
  SITE_CONTACT,
} from '@/data/siteData';
import { ClientLogoMark } from '@/components/ui/ClientLogoMark';
import { ProjectRevealCard } from '@/components/projects/ProjectRevealCard';
import { ItalicSweepScrollText } from '@/components/ui/ItalicSweepScrollText';
import { GlassCard } from '@/components/ui/GlassCard';
import { CaseStudyTicket } from '@/components/sections/CaseStudyTicket';

export function DesktopHomeExperience() {
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);

  const renderDiffIcon = (num: string) => {
    const cls = 'w-5 h-5 text-[#C4A5FF] shrink-0';
    switch (num) {
      case '01':
        return <Brain className={cls} aria-hidden="true" />;
      case '02':
        return <Gem className={cls} aria-hidden="true" />;
      case '03':
        return <Clapperboard className={cls} aria-hidden="true" />;
      case '04':
        return <PenLine className={cls} aria-hidden="true" />;
      case '05':
        return <BarChart3 className={cls} aria-hidden="true" />;
      case '06':
      default:
        return <Lightbulb className={cls} aria-hidden="true" />;
    }
  };

  const renderServiceIcon = (num: string | undefined, size: 'lg' | 'sm') => {
    const cls = size === 'lg' ? 'w-7 h-7 text-[#C4A5FF] shrink-0' : 'w-5 h-5 text-[#C4A5FF] shrink-0';
    switch (num) {
      case '01':
        return <Play className={cls} aria-hidden="true" />;
      case '02':
        return <Layers className={cls} aria-hidden="true" />;
      case '03':
        return <Award className={cls} aria-hidden="true" />;
      case '04':
        return <PenLine className={cls} aria-hidden="true" />;
      case '05':
        return <Users className={cls} aria-hidden="true" />;
      case '06':
        return <BarChart3 className={cls} aria-hidden="true" />;
      case '07':
        return <Code2 className={cls} aria-hidden="true" />;
      case '08':
        return <Clapperboard className={cls} aria-hidden="true" />;
      case '09':
        return <Target className={cls} aria-hidden="true" />;
      case '10':
      default:
        return <TrendingUp className={cls} aria-hidden="true" />;
    }
  };

  // Ordered to match the 2-column (01/04, 02/05, 03/06) grid cadence while keeping every differentiator
  const orderedDiffIndices = [0, 3, 1, 4, 2, 5];
  const orderedDiffs = orderedDiffIndices
    .map((idx) => KEY_DIFFERENTIATORS[idx])
    .filter(Boolean);

  // Split 10 real services cleanly into 3 + 4 + 3 bento grid rows
  const servicesRow1 = SERVICES_DATA.slice(0, 3); // 01, 02, 03
  const servicesRow2 = SERVICES_DATA.slice(3, 7); // 04, 05, 06, 07
  const servicesRow3 = SERVICES_DATA.slice(7, 10); // 08, 09, 10

  // Ordered sector button matrix matching 01/04, 02/05, 03/06
  const orderedSectorIndices = [0, 3, 1, 4, 2, 5];
  const activeSector = TARGET_INDUSTRIES[activeSectorIdx] || TARGET_INDUSTRIES[0];

  const renderServiceBentoCard = (service: (typeof SERVICES_DATA)[number], _isFourColRow = false) => {
    const idx = SERVICES_DATA.findIndex((s) => s.slug === service.slug);
    return (
      <ServiceRevealCard
        key={service.slug}
        service={service}
        index={idx >= 0 ? idx : 0}
        variant="compact"
      />
    );
  };

  return (
    <div className="relative z-10 w-full bg-transparent text-[#F5F3FF] antialiased">
      {/* 1. Post-Intro Hero Section (Translucent over live 3D CosmicBackground stardust) */}
      <section
        id="desktop-post-intro-cta"
        className="relative overflow-hidden border-t border-b border-[#1D1733] bg-[#06040E]/55"
      >
        {/* Deep, wide top radial violet light bloom bridging cleanly out of the 270-frame intro */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(112,66,255,0.28)_0%,rgba(167,139,250,0.08)_48%,transparent_76%)]"
        />

        <div className="relative max-w-[1280px] mx-auto px-8 lg:px-20 py-14 lg:py-16">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-4">
            <span className="font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF]">
              RYZEWORKS • A UNIT OF AINTRIX GLOBAL
            </span>

            <ItalicSweepScrollText
              text={"Let's Turn Your [] Brand\nInto Your [] *Competitive Edge.*"}
              textClassName="text-[36px] lg:text-[48px] leading-[1.08] tracking-[-0.022em] font-medium"
              range={[0.02, 0.42, 0.84, 0.98]}
              autoPlay={7.5}
              rise={0.56}
              lift={0.28}
              exit
              sweep
              glyphLoop
            />

            <p className="text-[14px] lg:text-[15px] leading-[22px] text-[#9E98B3] max-w-2xl text-pretty">
              {SITE_CONTACT.positioning}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#2B2347] bg-[#0D0A19]/90 text-[#F5F3FF] text-[12px] leading-[16px] tracking-[0.4px] font-semibold hover:border-[#C4A5FF] hover:bg-[#120E24] transition-colors duration-150 ease-out"
              >
                <span>EXPLORE OUR CREATIVE WORK</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C4A5FF] text-[#0E091A] text-[12px] leading-[16px] tracking-[0.4px] font-semibold hover:bg-[#EDE5FF] transition-colors duration-150 ease-out"
              >
                <span>START YOUR PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trusted By Marquee Strip */}
      <section
        id="clients"
        className="relative border-b border-[#1D1733] bg-[#090614]/85 py-8 overflow-hidden select-none"
      >
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#06040E] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#06040E] to-transparent z-10" />

        <div className="max-w-[1280px] mx-auto px-8 lg:px-20 flex flex-col items-center gap-4">
          <span className="font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#9E98B3] text-center">
            TRUSTED BY BRANDS WE COLLABORATE WITH
          </span>
        </div>

        <div className="flex overflow-hidden mt-4">
          <div className="animate-marquee flex items-center gap-16 opacity-80 hover:opacity-100 transition-opacity duration-300">
            {[...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex items-center justify-center shrink-0 px-2 transition-transform duration-200 hover:scale-105"
              >
                <ClientLogoMark client={client} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What Ryzeworks Does */}
      <section id="about" className="py-20 border-b border-[#1D1733] bg-transparent">
        <div className="max-w-[1280px] mx-auto px-8 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="inline-flex items-center self-start px-4 py-1.5 rounded-full bg-[#18132E]/90 border border-[#C4A5FF]/20 font-mono text-[11px] leading-[16px] tracking-[1.6px] font-medium uppercase text-[#D8C6FF] shadow-[inset_0_1px_0_rgba(196,165,255,0.16)]">
              {'// WHAT RYZEWORKS DOES'}
            </span>
            <h2 className="font-display text-[36px] lg:text-[46px] leading-[1.08] tracking-[-0.03em] font-extrabold text-[#FFFFFF] max-w-[460px]">
              Ryzeworks is a creative partner for businesses ready to{' '}
              <span className="text-[#C4A5FF]">build a distinctive brand</span> and grow with
              purpose.
            </h2>
            <div className="w-10 h-[2px] rounded-full bg-[#7042FF]" aria-hidden="true" />
            <p className="text-[14px] lg:text-[14.5px] leading-[23px] text-[#C6C0DA] max-w-[450px] text-pretty">
              Ryzeworks is a creative branding and marketing company that helps businesses build
              distinctive brands and turn their market presence into measurable business
              opportunities.
            </p>
            <p className="text-[14px] lg:text-[14.5px] leading-[23px] text-[#C6C0DA] max-w-[450px] text-pretty">
              We combine strategic brand development, creative direction, content strategy,
              cinematic visual production and performance-driven marketing to shape how brands
              look, communicate, connect with their audiences and convert attention into enquiries
              and customers.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 self-start mt-1.5 px-7 py-3 rounded-full border border-[#C4A5FF]/45 bg-[#0D0A19]/90 text-[#F5F3FF] text-[13.5px] leading-[18px] font-medium hover:border-[#C4A5FF] hover:bg-[#18132E] shadow-[0_0_24px_-6px_rgba(167,139,250,0.48)] transition-colors duration-150"
            >
              <span>Grow Your Brand</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C4A5FF]" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {orderedDiffs.map((diff) => (
              <GlassCard
                key={diff.num}
                as="article"
                radius={18}
                rimWidth={8}
                blur={9}
                refraction={14}
                tint="rgba(14, 9, 32, 0.56)"
                className="h-full"
                contentClassName="gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="px-3 py-0.5 rounded-full bg-[#1A1433]/90 border border-[#C4A5FF]/25 font-mono text-[11px] leading-[16px] tracking-[1.2px] font-semibold text-[#E8DEFF] shrink-0">
                    {diff.num}
                  </span>
                  {renderDiffIcon(diff.num)}
                </div>
                <h3 className="text-[16.5px] leading-[22px] tracking-[-0.018em] font-semibold text-[#FFFFFF]">
                  {diff.title}
                </h3>
                <p className="text-[13px] leading-[19.5px] text-[#BCB6D1] font-normal">
                  {diff.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our 10 Services Bento Grid */}
      <section id="services" className="py-20 border-b border-[#1D1733] bg-transparent">
        <div className="max-w-[1280px] mx-auto px-8 lg:px-20 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF]">
                OUR SERVICES
              </span>
              <p className="text-[16px] leading-[26px] text-[#F5F3FF] max-w-3xl">
                We combine strategy, creativity, content and execution to help brands build a
                stronger presence, connect with their audience and grow.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF] hover:text-[#F5F3FF] transition-colors duration-150 shrink-0"
            >
              <span>VIEW ALL SERVICES</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Row 1: 3 Columns (01, 02, 03) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {servicesRow1.map((service) => renderServiceBentoCard(service, false))}
          </div>

          {/* Row 2: 4 Columns (04, 05, 06, 07) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {servicesRow2.map((service) => renderServiceBentoCard(service, true))}
          </div>

          {/* Row 3: 3 Columns (08, 09, 10) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {servicesRow3.map((service) => renderServiceBentoCard(service, false))}
          </div>
        </div>
      </section>

      {/* 5. Selected Projects */}
      <section id="work" className="py-20 border-b border-[#1D1733] bg-transparent">
        <div className="max-w-[1280px] mx-auto px-8 lg:px-20 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF]">
                {'// SELECTED PROJECTS'}
              </span>
              <p className="text-[20px] leading-[28px] tracking-[-0.25px] font-semibold text-[#F5F3FF]">
                Brand building, content strategy and visual storytelling in action.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF] hover:text-[#F5F3FF] transition-colors duration-150 shrink-0"
            >
              <span>VIEW ALL PROJECTS</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectRevealCard
                key={project.id}
                project={project}
                variant="home-desktop"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Target Sectors Interactive Showcase */}
      <section className="py-20 border-b border-[#1D1733] bg-transparent">
        <div className="max-w-[1280px] mx-auto px-8 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF]">
                {'// TARGET SECTORS'}
              </span>
              <h2 className="font-display text-[32px] lg:text-[36px] leading-[40px] lg:leading-[44px] tracking-[-0.75px] font-medium text-[#F5F3FF] text-balance">
                Built for Ambitious Brands Across Industries
              </h2>
              <p className="text-[14px] leading-[22px] text-[#9E98B3] text-pretty">
                We partner with startups, entrepreneurs, founders and established brands looking to strengthen market positioning and generate consistent business opportunities.
              </p>
            </div>

            <div id="sector-buttons" className="grid grid-cols-2 gap-2">
              {orderedSectorIndices.map((sectorIdx) => {
                const sector = TARGET_INDUSTRIES[sectorIdx];
                if (!sector) return null;
                const num = String(sectorIdx + 1).padStart(2, '0');
                const isActive = sectorIdx === activeSectorIdx;
                return (
                  <button
                    key={sector.name}
                    type="button"
                    onClick={() => setActiveSectorIdx(sectorIdx)}
                    className={
                      isActive
                        ? 'px-4 py-2.5 rounded-full bg-[#C4A5FF] text-[#0E091A] text-[12px] leading-[18px] font-medium text-left flex items-center gap-2 transition-colors duration-150'
                        : 'px-4 py-2.5 rounded-full bg-[#0D0A19]/88 border border-[#2B2347] text-[#9E98B3] hover:border-[#C4A5FF] hover:text-[#F5F3FF] text-[12px] leading-[18px] text-left flex items-center gap-2 transition-colors duration-150'
                    }
                  >
                    <span className="font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium">
                      {num}
                    </span>
                    <span className="truncate">{sector.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-[24px] border border-[#2B2347] bg-[linear-gradient(180deg,rgba(167,139,250,0.06)_0%,rgba(14,9,32,0.88)_100%)] shadow-[inset_0_1px_0_0_rgba(167,139,250,0.22),0_20px_50px_-20px_rgba(0,0,0,0.8)] overflow-hidden min-h-[280px] p-8 flex flex-col justify-between">
              {/* Luminous Violet Orbital Arc Visual (Retains cosmic stardust transparency) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(196,165,255,0.22)_0%,rgba(112,66,255,0.12)_42%,transparent_72%)]"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 400 260"
                fill="none"
                className="pointer-events-none absolute right-0 bottom-0 h-full w-auto opacity-45"
              >
                <circle cx="320" cy="220" r="140" stroke="url(#sector-arc)" strokeWidth="1.2" />
                <circle cx="320" cy="220" r="195" stroke="url(#sector-arc)" strokeWidth="0.9" strokeDasharray="4 6" />
                <defs>
                  <linearGradient id="sector-arc" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#C4A5FF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#7042FF" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative z-10 flex flex-col items-start gap-4 max-w-lg">
                <span className="px-4 py-1.5 rounded-full bg-[#18132E]/90 border border-[#2B2347] text-[12px] leading-[18px] text-[#F5F3FF]">
                  {activeSector.name}
                </span>
                <p className="text-[20px] leading-[28px] font-medium text-[#F5F3FF] text-pretty">
                  {activeSector.desc}
                </p>
                <p className="text-[14px] leading-[22px] text-[#9E98B3] text-pretty">
                  We partner with startups, entrepreneurs, founders and established brands looking to strengthen their market positioning, improve brand perception, expand their audience and generate consistent business opportunities.
                </p>
              </div>

              <div className="relative z-10 pt-6 flex items-center justify-between text-xs font-mono text-[#9E98B3]">
                <span>SECTOR {String(activeSectorIdx + 1).padStart(2, '0')} / 06</span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[#C4A5FF] hover:text-[#F5F3FF] transition-colors"
                >
                  <span>Discuss {activeSector.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Case Studies */}
      <section id="case-studies" className="py-20 border-b border-[#1D1733] bg-transparent">
        <div className="max-w-[1280px] mx-auto px-8 lg:px-20 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF]">
                {'// CASE STUDIES'}
              </span>
              <p className="text-[20px] leading-[28px] tracking-[-0.25px] font-semibold text-[#F5F3FF]">
                Deep dives into brand strategy, storytelling and execution.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 font-mono text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#C4A5FF] hover:text-[#F5F3FF] transition-colors duration-150 shrink-0"
            >
              <span>VIEW CASE STUDIES</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {CASE_STUDIES.map((cs, idx) => (
            <CaseStudyTicket key={cs.id} caseStudy={cs} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default DesktopHomeExperience;
