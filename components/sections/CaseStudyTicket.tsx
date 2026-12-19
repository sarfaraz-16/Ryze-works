'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BarChart3, Mail } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { CASE_STUDIES } from '@/data/siteData';
import { DitheringShaderBackdrop } from '@/components/ui/DitheringShaderBackdrop';

type CaseStudy = (typeof CASE_STUDIES)[number];

const PERF_RATIO = 0.654;
const CORNER_RADIUS = 22;
const NOTCH_RADIUS = 20;

function ticketClipPath(
  width: number,
  height: number,
  perfRatio = PERF_RATIO,
  cornerRadius = CORNER_RADIUS,
  notchRadius = NOTCH_RADIUS,
): string {
  const w = Math.max(320, width);
  const h = Math.max(200, height);
  const r = Math.min(cornerRadius, h * 0.14);
  const n = Math.min(notchRadius, w * 0.04, h * 0.12);
  const p = w * perfRatio;

  return [
    `M ${r} 0`,
    `L ${p - n} 0`,
    `A ${n} ${n} 0 0 0 ${p + n} 0`,
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w} ${r}`,
    `L ${w} ${h - r}`,
    `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
    `L ${p + n} ${h}`,
    `A ${n} ${n} 0 0 0 ${p - n} ${h}`,
    `L ${r} ${h}`,
    `A ${r} ${r} 0 0 1 0 ${h - r}`,
    `L 0 ${r}`,
    `A ${r} ${r} 0 0 1 ${r} 0`,
    'Z',
  ].join(' ');
}

function deriveCondensedSubtitle(cs: CaseStudy): string {
  const clientKebab = cs.client.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (cs.slug.startsWith(`${clientKebab}-`)) {
    const rest = cs.slug.slice(clientKebab.length + 1).replace(/-/g, ' ').trim();
    if (rest) return `${rest.toUpperCase()}.`;
  }
  if (cs.headline) return `${cs.headline.toUpperCase()}`;
  return 'BRAND & PRODUCTION.';
}

function parseTagParts(tag: string): { category: string; status: string } {
  const parts = tag.split('·').map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { category: parts[0], status: parts.slice(1).join(' · ') };
  }
  return { category: tag || 'Brand & Production', status: 'Featured' };
}

export interface CaseStudyTicketProps {
  caseStudy: CaseStudy;
  index?: number;
}

export function CaseStudyTicket({ caseStudy, index = 0 }: CaseStudyTicketProps) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [hovering, setHovering] = useState(false);
  const [dims, setDims] = useState<{ w: number; h: number }>({ w: 1120, h: 332 });

  useEffect(() => {
    const el = sizeRef.current;
    if (!el) return;

    const update = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w > 100 && h > 100) {
        setDims((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isCompact = dims.w < 720;
  const clipD = useMemo(() => ticketClipPath(dims.w, dims.h), [dims.w, dims.h]);
  const clipStyle = useMemo(
    () => (isCompact ? undefined : `path('${clipD}')`),
    [clipD, isCompact],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion) return;
      const el = tiltRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      const maxTilt = 3.5;
      el.style.transform = `perspective(1200px) rotateX(${-(dy * 2) * maxTilt}deg) rotateY(${dx * 2 * maxTilt}deg) scale(1.008)`;
      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(38% 58% at ${(dx + 0.5) * 100}% ${(dy + 0.5) * 100}%, rgba(237, 229, 255, 0.14) 0%, rgba(196, 165, 255, 0.04) 45%, transparent 72%)`;
      }
    },
    [shouldReduceMotion],
  );

  const handlePointerLeave = useCallback(() => {
    setHovering(false);
    if (tiltRef.current) {
      tiltRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
    if (glareRef.current) {
      glareRef.current.style.background = 'transparent';
    }
  }, []);

  const steps: string[] = caseStudy.execution
    .split('→')
    .map((s: string) => s.trim().replace(/\.$/, '').toUpperCase())
    .filter(Boolean);

  const { category, status } = parseTagParts(caseStudy.tag);
  const leadSubtitle = caseStudy.title.includes('—')
    ? caseStudy.title.split('—').slice(1).join('—').trim()
    : caseStudy.headline;
  const lineTwoTitle = deriveCondensedSubtitle(caseStudy);
  const ticketNum = String(index + 1).padStart(2, '0');

  return (
    <div
      className="group relative w-full"
      style={{
        filter:
          'drop-shadow(0 24px 48px rgba(0, 0, 0, 0.72)) drop-shadow(0 0 28px rgba(112, 66, 255, 0.20))',
      }}
    >
      <div
        ref={tiltRef}
        data-cursor="VIEW"
        onPointerEnter={() => !shouldReduceMotion && setHovering(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full will-change-transform"
        style={{
          transition: hovering ? 'none' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          ref={sizeRef}
          className={`relative w-full overflow-hidden bg-[#090414] ${
            isCompact ? 'rounded-[20px] border border-[#C4A5FF]/45' : ''
          }`}
          style={
            clipStyle
              ? { clipPath: clipStyle, WebkitClipPath: clipStyle }
              : undefined
          }
        >
          {/* Animated WebGL2 Dithering Shader Texture */}
          <DitheringShaderBackdrop
            colorBack="#090414"
            colorFront="#5B21B6"
            pxSize={0.75}
            scale={1.0}
            speed={0.38}
          />

          {/* Obsidian contrast scrim so text & iconography pop sharply over dithering */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(95deg,rgba(6,4,14,0.82)_0%,rgba(6,4,14,0.52)_55%,rgba(8,4,20,0.74)_100%)]"
          />

          {/* Vertical dashed perforation seam aligned with top & bottom ticket notches (desktop) */}
          {!isCompact && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-10 hidden md:block"
              style={{
                left: `${PERF_RATIO * 100}%`,
                top: NOTCH_RADIUS + 4,
                bottom: NOTCH_RADIUS + 4,
                width: 1.5,
                transform: 'translateX(-50%)',
                backgroundImage:
                  'repeating-linear-gradient(to bottom, rgba(245, 243, 255, 0.38) 0 6px, transparent 6px 13px)',
              }}
            />
          )}

          {/* Main Ticket Content Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-[65.4%_34.6%]">
            {/* Left Primary Story + Workflow */}
            <div className="px-5 py-6 sm:px-7 lg:px-9 lg:py-7 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[10px] lg:text-[11px] leading-[16px] tracking-[1.6px] uppercase text-[#E2DCF5]/75">
                  {caseStudy.client.toUpperCase()} {'//'} {category.toUpperCase()} {'//'} CASE STUDY [ {status.toUpperCase()} ]
                </span>

                <h3
                  className="text-[32px] sm:text-[36px] lg:text-[48px] leading-[0.96] tracking-[0.015em] uppercase text-[#FFFFFF] drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)]"
                  style={{ fontFamily: "var(--font-condensed), 'Anton', sans-serif" }}
                >
                  <span className="block">{caseStudy.client.toUpperCase()}</span>
                  <span className="block">{lineTwoTitle}</span>
                </h3>

                <p className="text-[15px] sm:text-[16px] lg:text-[18px] leading-[22px] lg:leading-[24px] font-medium text-[#C4A5FF]">
                  {leadSubtitle}
                </p>

                <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-0.5">
                  <p className="text-[12.5px] lg:text-[13px] leading-[19px] text-[#D8D2EB]/85 max-w-[430px] text-pretty">
                    {caseStudy.strategy}
                  </p>

                  <Link
                    href={`/case-studies/${caseStudy.slug}`}
                    className="inline-flex items-center justify-center gap-2 self-start xl:self-center px-5 py-2.5 rounded-full border border-[#C4A5FF]/65 bg-[#120D24]/90 text-[#F5F3FF] text-[12px] lg:text-[13px] leading-[18px] tracking-[0.5px] font-semibold shadow-[0_0_24px_-4px_rgba(167,139,250,0.55)] hover:border-[#C4A5FF] hover:bg-[#1E1442] transition-all duration-150 shrink-0"
                  >
                    <span>VIEW CASE STUDY</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C4A5FF]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="pt-3.5 border-t border-white/[0.12] flex flex-wrap items-center gap-2 font-mono text-[10px] lg:text-[11px] leading-[16px] tracking-[0.9px] text-[#E2DCF5]/85">
                {steps.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span>{step}</span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-[#C4A5FF]" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Right Challenge, Engagement Status + Vertical Production Stub */}
            <div className="flex flex-col md:flex-row md:items-stretch border-t border-dashed border-white/25 md:border-t-0">
              <div className="flex-1 px-5 py-6 lg:px-6 lg:py-7 flex flex-col justify-between gap-5">
                <div className="flex items-start gap-3.5">
                  <span className="p-2 rounded-[7px] bg-[#18132E]/90 border border-[#D99B4E]/35 text-[#D99B4E] shrink-0 shadow-[0_0_16px_-6px_rgba(217,155,78,0.45)]">
                    <Mail className="w-4 h-4 lg:w-[18px] lg:h-[18px]" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10.5px] lg:text-[11px] leading-[16px] tracking-[1.4px] font-semibold uppercase text-[#D99B4E]">
                      THE CHALLENGE
                    </span>
                    <p className="text-[12px] leading-[18px] text-[#D8D2EB]/90 text-pretty">
                      {caseStudy.challenge}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="p-2 rounded-[7px] bg-[#18132E]/90 border border-[#D99B4E]/35 text-[#D99B4E] shrink-0 shadow-[0_0_16px_-6px_rgba(217,155,78,0.45)]">
                    <BarChart3 className="w-4 h-4 lg:w-[18px] lg:h-[18px]" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10.5px] lg:text-[11px] leading-[16px] tracking-[1.4px] font-semibold uppercase text-[#D99B4E]">
                      ENGAGEMENT STATUS
                    </span>
                    <p className="text-[12px] leading-[18px] text-[#D8D2EB]/90 text-pretty">
                      {caseStudy.results}
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Horizontal Stub Strip */}
              <div className="md:hidden px-5 py-3 border-t border-white/[0.10] flex items-center justify-between">
                <span
                  className="text-[16px] leading-none tracking-[0.04em] uppercase text-[#F5F3FF]/95"
                  style={{ fontFamily: "var(--font-condensed), 'Anton', sans-serif" }}
                >
                  CASE STUDY {'//'} {ticketNum} PRODUCTION
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-[#C4A5FF]/55"
                  fill="currentColor"
                >
                  <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
                </svg>
              </div>

              {/* Vertical Ticket Stub (Desktop) */}
              <div className="hidden md:flex relative w-[44px] lg:w-[54px] shrink-0 items-center justify-center pr-2 lg:pr-3 select-none">
                <span
                  className="text-[17px] lg:text-[21px] leading-none tracking-[0.04em] uppercase text-[#F5F3FF]/95 whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
                  style={{
                    fontFamily: "var(--font-condensed), 'Anton', sans-serif",
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)',
                  }}
                >
                  CASE STUDY {'//'} {ticketNum} PRODUCTION
                </span>

                {/* Subtle 4-point star accent bottom-left of stub */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute -left-3 bottom-4 w-6 h-6 text-[#C4A5FF]/45"
                  fill="currentColor"
                >
                  <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Crisp SVG Border Tracing Rounded Corners & Curved Top/Bottom Notches */}
          {!isCompact && (
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${dims.w} ${dims.h}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full z-20 hidden md:block"
            >
              <path
                d={clipD}
                fill="none"
                className="stroke-[#C4A5FF]/45 transition-colors duration-200 group-hover:stroke-[#C4A5FF]/85"
                strokeWidth={1.6}
              />
            </svg>
          )}
        </div>

        {/* Dynamic pointer-tracked specular glare clipped to ticket silhouette */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            clipPath: clipStyle,
            WebkitClipPath: clipStyle,
            transition: hovering ? 'none' : 'background 420ms ease-out',
          }}
        />
      </div>
    </div>
  );
}

export default CaseStudyTicket;
