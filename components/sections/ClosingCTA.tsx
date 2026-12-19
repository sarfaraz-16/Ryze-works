import React from "react";
import Link from "next/link";
import { SITE_CONTACT } from "@/data/siteData";
import { ClosingHeadlineType } from "@/components/sections/ClosingHeadlineType";
import { StickerFlood } from "@/components/ui/StickerFlood";

const CAPABILITY_ITEMS = [
  { label: "BRAND STRATEGY", textClass: "text-[#C4A5FF]", dotClass: "bg-[#C4A5FF] shadow-[0_0_8px_rgba(196,165,255,0.85)]" },
  { label: "VIDEO PRODUCTION", textClass: "text-amber-300/95", dotClass: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]" },
  { label: "CREATIVE DIRECTION", textClass: "text-cyan-300/95", dotClass: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" },
  { label: "PERFORMANCE MARKETING", textClass: "text-emerald-300/95", dotClass: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" },
  { label: "DIGITAL EXPERIENCES", textClass: "text-sky-300/95", dotClass: "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]" },
  { label: "CREATIVE INFRASTRUCTURE", textClass: "text-fuchsia-300/95", dotClass: "bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.85)]" },
] as const;

// Precompute static 3D perspective wireframe terrain wave (rows + cross-ribs, zero runtime cost)
const { ROW_PATHS, COL_PATHS } = (() => {
  const ROWS = 22;
  const COLS = 52;
  const WIDTH = 1440;
  const points: Array<Array<{ x: number; y: number }>> = [];

  for (let r = 0; r < ROWS; r++) {
    const t = r / (ROWS - 1); // 0 = far horizon, 1 = foreground
    const rowPts: Array<{ x: number; y: number }> = [];
    const spread = 1340 + t * 620;
    const yBase = 88 + Math.pow(t, 1.08) * 265;

    for (let c = 0; c < COLS; c++) {
      const u = c / (COLS - 1);
      const x = WIDTH / 2 + (u - 0.5) * spread;

      const swellA = Math.sin(u * Math.PI * 3.2 - t * 2.4) * 32;
      const swellB = Math.cos(u * Math.PI * 6.4 + t * 3.8) * 16;
      const swellC = Math.sin((u * 4.6 - t * 2.9) * Math.PI) * 11;
      const flankRise = Math.pow(Math.abs(u - 0.52) * 1.9, 1.55) * 46;
      const elevation = (swellA + swellB + swellC + flankRise) * (0.45 + 0.55 * t);

      const y = yBase - elevation;
      rowPts.push({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
    }
    points.push(rowPts);
  }

  const rowPaths = points.map((row, rIdx) => {
    const t = rIdx / (ROWS - 1);
    const d = row
      .map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x},${pt.y}`)
      .join(" ");
    const peakAlpha = 0.18 + Math.sin(t * Math.PI) * 0.34;
    return { d, opacity: Number(peakAlpha.toFixed(2)) };
  });

  const colPaths: Array<{ d: string; opacity: number }> = [];
  for (let c = 0; c < COLS; c++) {
    const u = c / (COLS - 1);
    const d = points
      .map((row, rIdx) => `${rIdx === 0 ? "M" : "L"}${row[c].x},${row[c].y}`)
      .join(" ");
    const edgeFade = 0.14 + (1 - Math.abs(u - 0.5) * 1.35) * 0.16;
    colPaths.push({
      d,
      opacity: Number(Math.max(0.1, edgeFade).toFixed(2)),
    });
  }

  return { ROW_PATHS: rowPaths, COL_PATHS: colPaths };
})();

export const ClosingCTA: React.FC = () => {
  return (
    <div className="relative z-10 w-full">
      {/* Pre-Footer Capabilities Continuous Marquee Divider */}
      <div className="relative border-t border-[#1D1733] bg-[#06040E]/92 py-4 overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#06040E] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#06040E] to-transparent z-10"
        />

        <div className="flex overflow-hidden">
          <div
            style={{ animationDuration: "50s" }}
            className="animate-marquee flex items-center opacity-90 hover:opacity-100 transition-opacity duration-300"
          >
            {[
              ...CAPABILITY_ITEMS,
              ...CAPABILITY_ITEMS,
              ...CAPABILITY_ITEMS,
              ...CAPABILITY_ITEMS,
            ].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="flex items-center shrink-0 gap-7 sm:gap-9 pr-7 sm:pr-9 whitespace-nowrap"
              >
                <span
                  className={`font-mono text-[10px] sm:text-[11px] leading-[16px] tracking-[1.4px] font-semibold uppercase ${item.textClass}`}
                >
                  {item.label}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${item.dotClass}`}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Closing CTA Banner with midnight-violet gradient + sticker tide */}
      <section
        id="enquire"
        className="relative overflow-hidden touch-pan-y border-t border-b border-[#34216B]/70 bg-[linear-gradient(180deg,#21124B_0%,#190D3B_52%,#11082B_100%)] min-h-[82svh] pt-28 pb-[320px] sm:min-h-0 sm:pt-20 sm:pb-64 md:pt-24 md:pb-72"
      >
        {/* Subtle Luminous Violet Wireframe Horizon Wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        >
          <defs>
            <linearGradient id="closing-wireframe-row" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.25" />
              <stop offset="25%" stopColor="#8B5CF6" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.7" />
              <stop offset="75%" stopColor="#8B5CF6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="closing-wireframe-col" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5B21B6" stopOpacity="0.1" />
              <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {COL_PATHS.map((col, idx) => (
            <path
              key={`c-${idx}`}
              d={col.d}
              stroke="url(#closing-wireframe-col)"
              strokeWidth="0.75"
              opacity={col.opacity}
            />
          ))}

          {ROW_PATHS.map((row, idx) => (
            <path
              key={`r-${idx}`}
              d={row.d}
              stroke="url(#closing-wireframe-row)"
              strokeWidth="0.95"
              opacity={row.opacity}
            />
          ))}
        </svg>

        {/* Soft atmospheric violet glow behind centered CTA */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_48%_at_50%_32%,rgba(124,58,237,0.22),transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#160A36]/60 to-transparent"
        />

        {/* Interactive Sticker Flood Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
        >
          <StickerFlood
            look="stickers"
            fill={0.34}
            mobileFill={0.4}
            size={0.095}
            pourOriginY={0.66}
            bindClosestSection
          />
        </div>

        {/* Centered CTA Content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-20 flex flex-col items-center text-center gap-4 md:gap-5">
          <span className="font-mono text-[10px] sm:text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#D8CEFA]">
            VISION INTO INFLUENCE &bull; CREATIVITY INTO DISTINCTION
          </span>

          <ClosingHeadlineType />

          <Link
            href="/contact"
            className="mt-1 inline-flex items-center justify-center px-7 py-3 rounded-full bg-[linear-gradient(135deg,#7C3AED_0%,#6338F7_100%)] text-white text-[12px] leading-[16px] tracking-[0.8px] font-semibold uppercase shadow-[0_0_26px_rgba(124,58,237,0.55)] hover:brightness-110 transition-all duration-150"
          >
            ENQUIRE
          </Link>

          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="mt-1 font-mono text-[11px] sm:text-[12px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#DDD6FE] hover:text-white hover:underline underline-offset-4 transition-colors"
          >
            {SITE_CONTACT.email.toUpperCase()}
          </a>
        </div>
      </section>
    </div>
  );
};
