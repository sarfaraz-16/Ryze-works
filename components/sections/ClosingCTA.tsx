import React from "react";
import Link from "next/link";
import { SITE_CONTACT } from "@/data/siteData";

const CAPABILITY_ITEMS = [
  "BRAND STRATEGY",
  "VIDEO PRODUCTION",
  "CREATIVE DIRECTION",
  "PERFORMANCE MARKETING",
  "DIGITAL EXPERIENCES",
  "CREATIVE INFRASTRUCTURE",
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
      {/* Pre-Footer Capabilities Strip Divider */}
      <div className="border-t border-[#1D1733] bg-[#06040E]/92 py-4">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-20 flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-6 gap-y-2 text-[#9E98B3]">
          {CAPABILITY_ITEMS.map((item, idx) => (
            <React.Fragment key={item}>
              <span className="font-mono text-[10px] sm:text-[11px] leading-[16px] tracking-[1.3px] font-medium uppercase">
                {item}
              </span>
              {idx < CAPABILITY_ITEMS.length - 1 && (
                <span
                  className="w-1 h-1 rounded-full bg-[#C4A5FF]"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Static Closing CTA Banner matching _private/desktop ui */}
      <section
        id="enquire"
        className="relative overflow-hidden border-t border-b border-[#1D1733] bg-[#06040E]/85 py-16 sm:py-20 md:py-24"
      >
        {/* Static Violet 3D Wireframe Horizon Wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
        >
          <defs>
            <linearGradient id="closing-wireframe-row" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.45" />
              <stop offset="25%" stopColor="#8B5CF6" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#C4A5FF" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#8B5CF6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="closing-wireframe-col" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5B21B6" stopOpacity="0.15" />
              <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.2" />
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

        {/* Soft edge fade + subtle readability vignette behind centered text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgba(6,4,14,0.48),transparent_82%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06040E] via-transparent to-[#06040E]"
        />

        {/* Centered CTA Content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-20 flex flex-col items-center text-center gap-4 md:gap-5">
          <span className="font-mono text-[10px] sm:text-[11px] leading-[16px] tracking-[1.4px] font-medium uppercase text-[#F5F3FF]">
            VISION INTO INFLUENCE &bull; CREATIVITY INTO DISTINCTION
          </span>

          <h2 className="font-display text-[26px] sm:text-[34px] md:text-[42px] leading-[1.12] tracking-[-0.5px] font-semibold uppercase text-[#F5F3FF] max-w-4xl text-balance">
            LET&apos;S TURN YOUR BRAND INTO YOUR EDGE.
          </h2>

          <Link
            href="/contact"
            className="mt-1 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#C4A5FF] text-[#0E091A] text-[12px] leading-[16px] tracking-[0.6px] font-semibold uppercase hover:bg-[#EDE5FF] transition-colors duration-150"
          >
            ENQUIRE
          </Link>

          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="mt-1 font-mono text-[11px] sm:text-[12px] leading-[16px] tracking-[1.4px] uppercase text-[#F5F3FF] hover:text-[#C4A5FF] hover:underline underline-offset-4 transition-colors"
          >
            {SITE_CONTACT.email.toUpperCase()}
          </a>
        </div>
      </section>
    </div>
  );
};
