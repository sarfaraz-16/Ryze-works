'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  Clapperboard,
  Code2,
  Gem,
  Layers,
  Lightbulb,
  PenLine,
  Play,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Utensils,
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
import { ClientLogoMark } from '@/components/ui/ClientLogoMark';
import { ProjectMockup } from '@/components/ui/ProjectMockup';
import { MobileStackedDeck } from '@/components/ui/MobileStackedDeck';
import { MobileSingleCardStage } from '@/components/ui/MobileSingleCardStage';

export function MobileHomeExperience() {
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [activeAdvIdx, setActiveAdvIdx] = useState(0);

  const renderServiceIcon = (num?: string, highlighted = false) => {
    const cls = highlighted ? 'w-4 h-4 text-[#0E091A] shrink-0' : 'w-4 h-4 text-[#C4A5FF] shrink-0';
    switch (num) {
      case '01':
        return <Play className={cls} aria-hidden="true" />;
      case '02':
        return <Layers className={cls} aria-hidden="true" />;
      case '03':
        return <Gem className={cls} aria-hidden="true" />;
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

  const renderDiffIcon = (num: string) => {
    const cls = 'w-4 h-4 text-[#C4A5FF] shrink-0';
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

  const renderSectorIcon = (idx: number) => {
    const cls = 'w-4 h-4 text-[#C4A5FF] shrink-0';
    switch (idx) {
      case 0:
        return <Utensils className={cls} aria-hidden="true" />;
      case 1:
        return <Sparkles className={cls} aria-hidden="true" />;
      case 2:
        return <Gem className={cls} aria-hidden="true" />;
      case 3:
        return <Briefcase className={cls} aria-hidden="true" />;
      case 4:
        return <Code2 className={cls} aria-hidden="true" />;
      case 5:
      default:
        return <Building2 className={cls} aria-hidden="true" />;
    }
  };

  const activeAdv = KEY_DIFFERENTIATORS[activeAdvIdx] || KEY_DIFFERENTIATORS[0];

  return (
    <div className="w-full bg-[#080417] text-white overflow-x-hidden flex flex-col">
      {/* 1. Streamlined Post-Intro Hero Card */}
      <section id="mobile-home-start" className="px-4 pt-5 pb-6">
        <div className="rounded-[22px] bg-[linear-gradient(180deg,rgba(167,139,250,0.08)_0%,rgba(14,9,32,0.92)_100%)] border border-[#2B2347] shadow-[inset_0_1px_0_0_rgba(167,139,250,0.22)] p-5 text-center flex flex-col items-center gap-3">
          <span className="font-mono text-[10px] leading-[14px] tracking-[1.3px] font-semibold uppercase text-[#C4A5FF]">
            RYZEWORKS · A UNIT OF AINTRIX GLOBAL
          </span>
          <h2 className="font-display text-[26px] leading-[32px] tracking-[-0.5px] font-bold text-[#F5F3FF] text-balance">
            Let&apos;s Turn Your Brand Into Your{' '}
            <span className="text-[#C4A5FF]">Competitive Edge.</span>
          </h2>
          <p className="text-[13px] leading-[19px] text-[#9E98B3] text-pretty max-w-[300px]">
            {SITE_CONTACT.positioning}
          </p>

          <div className="w-full grid grid-cols-2 gap-2.5 pt-1">
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-[#0D0A19]/90 border border-[#2B2347] text-[#F5F3FF] text-[11px] leading-[14px] font-semibold uppercase tracking-[0.7px] hover:border-[#C4A5FF] transition-colors duration-150"
            >
              <span>EXPLORE WORK</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-[#C4A5FF] text-[#0E091A] text-[11px] leading-[14px] font-semibold uppercase tracking-[0.7px] hover:bg-[#EDE5FF] transition-colors duration-150"
            >
              <span>START PROJECT</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Continuous Scrolling Client Marquee */}
      <section className="relative py-4 border-y border-white/[0.08] bg-[#090614]/90 overflow-hidden select-none">
        <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#080417] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#080417] to-transparent z-10 pointer-events-none" />

        <div className="px-4 text-center mb-2.5">
          <p className="font-mono text-[10px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-[#9E98B3]">
            TRUSTED BY BRANDS WE COLLABORATE WITH
          </p>
        </div>

        <div className="flex overflow-hidden">
          <div className="animate-marquee flex items-center gap-9 opacity-85">
            {[...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex items-center justify-center shrink-0 px-1 whitespace-nowrap"
              >
                <ClientLogoMark client={client} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Single-Card Right-to-Left Services Stage ("OUR 10 SERVICES") */}
      <section id="our-services" aria-labelledby="mobile-services-heading" className="py-7 flex flex-col gap-3.5">
        <header className="px-4 flex flex-col gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[10px] leading-[14px] tracking-[1.3px] font-semibold uppercase text-[#C4A5FF]">
              {'// WHAT RYZEWORKS DOES'}
            </span>
            <h2
              id="mobile-services-heading"
              className="font-display text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-[#F5F3FF] uppercase"
            >
              OUR 10 SERVICES
            </h2>
          </div>

          <p className="text-[13px] leading-[19px] text-[#9E98B3] text-pretty">
            Strategy, branding, production, and growth built together to turn brand attention into measurable opportunities.
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-[#C4A5FF] hover:text-white transition-colors"
            >
              <span>All 10</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-medium text-[#9E98B3] hover:text-white transition-colors"
            >
              <span>About us</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <MobileSingleCardStage
          items={SERVICES_DATA}
          getKey={(s) => s.slug}
          getHref={(s) => `/services/${s.slug}`}
          getAriaLabel={(s, idx) => `Go to service ${idx + 1}: ${s.name}`}
          isHighlighted={(s) => s.num === '03'}
          statusPrefix="SERVICE"
          nextLabel="Next Service"
          regionLabel="Our 10 services carousel"
          dotsAriaLabel="Service card position"
          minStageHeightClass="min-h-[248px]"
          renderCardContent={(service) => {
            const num = service.num || '01';
            const cat = (service.category || service.group).toUpperCase();
            const isBrandHighlight = num === '03';
            return (
              <>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-semibold text-[#C4A5FF] tabular-nums shrink-0">
                      {num}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-mono text-[10px] leading-[13px] uppercase truncate ${
                        isBrandHighlight
                          ? 'bg-[#C4A5FF] text-[#0E091A] font-semibold'
                          : 'bg-[#18132E] border border-[#2B2347] text-[#9E98B3]'
                      }`}
                    >
                      {cat}
                    </span>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      isBrandHighlight
                        ? 'bg-[#C4A5FF]'
                        : 'bg-[#18132E] border border-[#2B2347]'
                    }`}
                  >
                    {renderServiceIcon(num, isBrandHighlight)}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-[16px] leading-[21px] tracking-[-0.15px] font-semibold text-[#F5F3FF]">
                    {service.name}
                  </h3>
                  <p className="text-[12px] leading-[16px] italic font-medium text-[#C4A5FF]">
                    {service.tagline}
                  </p>
                  <p className="text-[12px] leading-[17px] text-[#9E98B3] line-clamp-2 text-pretty">
                    {service.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] leading-[14px] font-semibold ${
                      isBrandHighlight ? 'text-[#C4A5FF]' : 'text-[#F5F3FF]'
                    }`}
                  >
                    Explore Service
                  </span>
                  <span className="text-[#C4A5FF] text-[12px] font-semibold" aria-hidden="true">
                    →
                  </span>
                </div>
              </>
            );
          }}
        />
      </section>

      {/* 4. Stacked Fan Featured Work Deck ("FEATURED WORK") */}
      <section id="featured-work" aria-labelledby="mobile-featured-work-heading" className="py-7 border-t border-white/[0.06] flex flex-col gap-3.5">
        <header className="px-4 flex items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[10px] leading-[14px] tracking-[1.3px] font-semibold uppercase text-[#C4A5FF]">
              {'// SELECTED PROJECTS'}
            </span>
            <h2
              id="mobile-featured-work-heading"
              className="font-display text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-[#F5F3FF]"
            >
              FEATURED WORK
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-[#C4A5FF] hover:text-white shrink-0 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </header>

        <MobileStackedDeck
          items={FEATURED_PROJECTS}
          activeIdx={activeWorkIdx}
          onChangeIdx={setActiveWorkIdx}
          getKey={(p) => p.id}
          getHref={(p) => `/projects/${p.slug}`}
          getAriaLabel={(p, idx) => `Go to project card ${idx + 1}: ${p.title}`}
          statusPrefix="CARD"
          nextLabel="Next Project"
          regionLabel="Featured work project cards"
          minDeckHeightClass="min-h-[405px]"
          dotsAriaLabel="Featured work deck position"
          renderCardContent={(project) => {
            const hasRemoteHero = Boolean(project.heroImage && project.heroImage.startsWith('http'));
            const shortLabel = project.linkText.replace(/\s*→\s*$/, '');
            return (
              <>
                <div className="relative h-[136px] w-full rounded-xl overflow-hidden bg-[#070411] border border-white/[0.06]">
                  {hasRemoteHero ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A19]/80 via-transparent to-black/35 pointer-events-none" />
                    </>
                  ) : (
                    <ProjectMockup slug={project.slug} className="w-full h-full scale-[0.88]" />
                  )}
                </div>

                <div className="flex flex-col gap-1 flex-1">
                  <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-[#18132E] border border-[#2B2347] font-mono text-[10px] leading-[13px] text-[#9E98B3]">
                    {project.industry}
                  </span>
                  <h3 className="text-[16px] leading-[21px] tracking-[-0.15px] font-semibold text-[#F5F3FF] mt-0.5">
                    {project.title}
                  </h3>
                  <p className="text-[11px] leading-[15px] font-medium text-[#C4A5FF] line-clamp-1">
                    {project.category}
                  </p>
                  <p className="text-[12px] leading-[17px] text-[#9E98B3] line-clamp-2 text-pretty">
                    {project.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <span className="text-[11px] leading-[14px] font-semibold text-[#F5F3FF]">
                    {shortLabel}
                  </span>
                  <span className="text-[#C4A5FF] text-[12px] font-semibold" aria-hidden="true">
                    →
                  </span>
                </div>
              </>
            );
          }}
        />
      </section>

      {/* 5. Interactive 2x3 Advantage Tiles ("THE RYZEWORKS ADVANTAGE") */}
      <section className="py-7 px-4 border-t border-white/[0.06] flex flex-col gap-3.5">
        <header className="flex flex-col gap-0.5">
          <span className="font-mono text-[10px] leading-[14px] tracking-[1.3px] font-semibold uppercase text-[#C4A5FF]">
            {'// WHY RYZEWORKS'}
          </span>
          <h2 className="font-display text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-[#F5F3FF]">
            THE RYZEWORKS ADVANTAGE
          </h2>
        </header>

        <div className="grid grid-cols-2 gap-2.5">
          {KEY_DIFFERENTIATORS.map((diff, idx) => {
            const isSelected = idx === activeAdvIdx;
            return (
              <button
                key={diff.num}
                type="button"
                onClick={() => setActiveAdvIdx(idx)}
                className={`rounded-[14px] p-3.5 text-left border flex flex-col gap-2 transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#18132E]/95 border-[#C4A5FF]/70 shadow-[0_0_20px_-8px_rgba(196,165,255,0.45)]'
                    : 'bg-[#0D0A19]/88 border-[#2B2347] hover:border-[#C4A5FF]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-[10px] leading-[14px] font-semibold tabular-nums ${
                      isSelected
                        ? 'bg-[#C4A5FF] text-[#0E091A]'
                        : 'bg-[#18132E] border border-[#2B2347] text-[#C4A5FF]'
                    }`}
                  >
                    {diff.num}
                  </span>
                  {renderDiffIcon(diff.num)}
                </div>
                <span className="text-[13px] leading-[17px] font-semibold text-[#F5F3FF]">
                  {diff.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Advantage Readout */}
        <article className="rounded-[14px] bg-[linear-gradient(180deg,rgba(167,139,250,0.06)_0%,rgba(14,9,32,0.9)_100%)] border border-[#2B2347] p-4 flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[1.2px] text-[#C4A5FF]">
              PILLAR {activeAdv.num}
            </span>
            <span className="text-zinc-600">·</span>
            <h3 className="text-[13px] font-semibold text-[#F5F3FF]">{activeAdv.title}</h3>
          </div>
          <p className="text-[13px] leading-[19px] text-[#9E98B3] text-pretty">
            {activeAdv.desc}
          </p>
        </article>
      </section>

      {/* 6. Single-Card Right-to-Left Target Sectors Stage ("TARGET SECTORS") */}
      <section aria-labelledby="mobile-sectors-heading" className="py-7 border-t border-white/[0.06] flex flex-col gap-3.5">
        <header className="px-4 flex flex-col gap-1.5">
          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[10px] leading-[14px] tracking-[1.3px] font-semibold uppercase text-[#C4A5FF]">
                {'// TARGET SECTORS'}
              </span>
              <h2
                id="mobile-sectors-heading"
                className="font-display text-[20px] leading-[26px] tracking-[-0.25px] font-bold text-[#F5F3FF] uppercase"
              >
                Built for Ambitious Brands Across Industries
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-[#C4A5FF] hover:text-white shrink-0 transition-colors"
            >
              <span>Enquire</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <p className="text-[13px] leading-[19px] text-[#9E98B3] text-pretty">
            Partnering with startups, founders, and established businesses to strengthen positioning and drive growth.
          </p>
        </header>

        <MobileSingleCardStage
          items={TARGET_INDUSTRIES}
          getKey={(sector) => sector.name}
          getHref={() => '/contact'}
          getAriaLabel={(sector, idx) => `Go to sector ${idx + 1}: ${sector.name}`}
          statusPrefix="SECTOR"
          nextLabel="Next Sector"
          regionLabel="Target industry sectors carousel"
          dotsAriaLabel="Target sector card position"
          minStageHeightClass="min-h-[224px]"
          renderCardContent={(sector, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] font-semibold text-[#C4A5FF] tabular-nums shrink-0">
                      {num}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#18132E] border border-[#2B2347] font-mono text-[10px] leading-[13px] text-[#9E98B3] uppercase truncate">
                      INDUSTRY FOCUS
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#18132E] border border-[#2B2347] flex items-center justify-center shrink-0">
                    {renderSectorIcon(idx)}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-[16px] leading-[21px] tracking-[-0.15px] font-semibold text-[#F5F3FF]">
                    {sector.name}
                  </h3>
                  <p className="text-[12px] leading-[16px] italic font-medium text-[#C4A5FF]">
                    {sector.desc}
                  </p>
                  <p className="text-[12px] leading-[17px] text-[#9E98B3] line-clamp-2 text-pretty">
                    Strengthening brand perception, audience growth, and consistent business opportunities across this sector.
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <span className="text-[11px] leading-[14px] font-semibold text-[#F5F3FF] truncate">
                    Discuss {sector.name}
                  </span>
                  <span className="text-[#C4A5FF] text-[12px] font-semibold" aria-hidden="true">
                    →
                  </span>
                </div>
              </>
            );
          }}
        />
      </section>

      {/* 7. Compact Case Study Spotlight ("STRATEGY IN ACTION") */}
      <section id="case-studies" className="py-7 border-t border-white/[0.06] flex flex-col gap-3.5">
        <header className="px-4 flex items-end justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[10px] leading-[14px] tracking-[1.3px] font-semibold uppercase text-[#C4A5FF]">
              {'// CASE STUDIES'}
            </span>
            <h2 className="font-display text-[22px] leading-[28px] tracking-[-0.4px] font-bold text-[#F5F3FF]">
              STRATEGY IN ACTION
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-[#C4A5FF] hover:text-white shrink-0 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </header>

        {CASE_STUDIES.map((cs) => {
          const hasHeroImage = Boolean(cs.image && cs.image.startsWith('http'));
          return (
            <Link
              key={cs.id}
              href={`/case-studies/${cs.slug}`}
              className="mx-4 rounded-[16px] bg-[linear-gradient(180deg,rgba(167,139,250,0.06)_0%,rgba(14,9,32,0.92)_100%)] border border-[#2B2347] hover:border-[#C4A5FF]/60 p-3.5 flex flex-col gap-2.5 transition-colors duration-150"
            >
              {/* Compact Top Row: Thumbnail + Title */}
              <div className="flex items-center gap-3">
                {hasHeroImage && (
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#070411] border border-white/[0.1] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cs.image}
                      alt={cs.client}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <span className="self-start px-2 py-0.5 rounded-full bg-[#18132E] border border-amber-400/30 text-[10px] leading-[13px] font-semibold text-amber-300 truncate max-w-full">
                    {cs.client} · {cs.tag}
                  </span>
                  <h3 className="text-[14px] leading-[18px] tracking-[-0.1px] font-semibold text-[#F5F3FF] line-clamp-2">
                    {cs.title}
                  </h3>
                </div>
              </div>

              <p className="text-[12px] leading-[17px] text-[#9E98B3] line-clamp-2">
                {cs.strategy}
              </p>

              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-[#C4A5FF]/85 truncate">
                  {cs.execution}
                </span>
                <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C4A5FF] text-[#0E091A] text-[10px] leading-[13px] tracking-[0.6px] font-semibold uppercase">
                  <span>View</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}

export default MobileHomeExperience;
