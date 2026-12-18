"use client";

import React, { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  AtSign,
  BarChart2,
  BarChart3,
  Box,
  CalendarDays,
  Camera,
  Check,
  Film,
  Image as ImageIcon,
  Lightbulb,
  Megaphone,
  MessageCircle,
  MessageSquare,
  PenLine,
  RefreshCw,
  RotateCw,
  Send,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import FlipCard from "@/components/ui/FlipCard";
import { ScrollStackItem } from "@/components/ui/ScrollStack";
import {
  PACKAGE_COMPARISON_ROWS,
  type RetainerPlan,
} from "@/data/pricingData";

export type PricingStackTone =
  | "violet"
  | "lavender"
  | "amethyst"
  | "indigo"
  | "void";

interface ToneConfig {
  cardStyle: CSSProperties;
  topGlowStyle: CSSProperties;
  badgeStyle: CSSProperties;
  eyebrowColor: string;
}

const TONE_MAP: Record<PricingStackTone, ToneConfig> = {
  // Stack 01: Deep Royal Violet base
  violet: {
    cardStyle: {
      background:
        "linear-gradient(155deg, rgba(46, 22, 118, 0.94) 0%, rgba(22, 12, 56, 0.96) 52%, rgba(11, 7, 28, 0.98) 100%)",
      borderColor: "rgba(139, 92, 246, 0.52)",
      boxShadow:
        "0 -12px 45px rgba(8, 4, 23, 0.8), 0 24px 65px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(196, 165, 255, 0.25)",
    },
    topGlowStyle: {
      background:
        "linear-gradient(90deg, transparent 0%, rgba(139, 92, 246, 0.95) 50%, transparent 100%)",
    },
    badgeStyle: {
      backgroundColor: "rgba(112, 66, 255, 0.28)",
      borderColor: "rgba(196, 165, 255, 0.45)",
      color: "#E9D5FF",
    },
    eyebrowColor: "#C4A5FF",
  },

  // Stack 02: Distinct brighter Lavender-Mist glass
  lavender: {
    cardStyle: {
      background:
        "linear-gradient(155deg, rgba(78, 54, 158, 0.92) 0%, rgba(42, 28, 96, 0.95) 52%, rgba(19, 13, 46, 0.98) 100%)",
      borderColor: "rgba(184, 150, 255, 0.55)",
      boxShadow:
        "0 -12px 45px rgba(8, 4, 23, 0.8), 0 24px 65px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(233, 213, 255, 0.3)",
    },
    topGlowStyle: {
      background:
        "linear-gradient(90deg, transparent 0%, rgba(216, 180, 254, 0.95) 50%, transparent 100%)",
    },
    badgeStyle: {
      backgroundColor: "rgba(184, 150, 255, 0.25)",
      borderColor: "rgba(233, 213, 255, 0.5)",
      color: "#F3E8FF",
    },
    eyebrowColor: "#E9D5FF",
  },

  // Stack 03: Rich Amethyst / Plum-Violet tint
  amethyst: {
    cardStyle: {
      background:
        "linear-gradient(155deg, rgba(86, 30, 128, 0.92) 0%, rgba(46, 18, 78, 0.96) 52%, rgba(20, 10, 40, 0.98) 100%)",
      borderColor: "rgba(217, 70, 239, 0.42)",
      boxShadow:
        "0 -12px 45px rgba(8, 4, 23, 0.8), 0 24px 65px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(240, 171, 252, 0.25)",
    },
    topGlowStyle: {
      background:
        "linear-gradient(90deg, transparent 0%, rgba(232, 121, 249, 0.9) 50%, transparent 100%)",
    },
    badgeStyle: {
      backgroundColor: "rgba(217, 70, 239, 0.2)",
      borderColor: "rgba(240, 171, 252, 0.45)",
      color: "#FAE8FF",
    },
    eyebrowColor: "#F0ABFC",
  },

  // Stack 04: Cosmic Sapphire-Indigo glow (matches particle cyan accents)
  indigo: {
    cardStyle: {
      background:
        "linear-gradient(155deg, rgba(30, 52, 122, 0.94) 0%, rgba(20, 26, 74, 0.96) 52%, rgba(12, 12, 38, 0.98) 100%)",
      borderColor: "rgba(99, 102, 241, 0.52)",
      boxShadow:
        "0 -12px 45px rgba(8, 4, 23, 0.8), 0 24px 65px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(165, 180, 252, 0.28)",
    },
    topGlowStyle: {
      background:
        "linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.88) 50%, transparent 100%)",
    },
    badgeStyle: {
      backgroundColor: "rgba(56, 189, 248, 0.16)",
      borderColor: "rgba(125, 211, 252, 0.42)",
      color: "#E0F2FE",
    },
    eyebrowColor: "#BAE6FD",
  },

  // Stack 05: Smoked Slate-Obsidian finish
  void: {
    cardStyle: {
      background:
        "linear-gradient(155deg, rgba(52, 46, 82, 0.94) 0%, rgba(26, 22, 46, 0.97) 52%, rgba(12, 9, 24, 0.99) 100%)",
      borderColor: "rgba(255, 255, 255, 0.22)",
      boxShadow:
        "0 -12px 45px rgba(8, 4, 23, 0.85), 0 24px 65px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
    },
    topGlowStyle: {
      background:
        "linear-gradient(90deg, transparent 0%, rgba(228, 228, 231, 0.75) 50%, transparent 100%)",
    },
    badgeStyle: {
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      borderColor: "rgba(255, 255, 255, 0.24)",
      color: "#F4F4F5",
    },
    eyebrowColor: "#D4D4D8",
  },
};

export interface PricingStackSectionProps {
  id: string;
  stepNumber: string;
  eyebrow: string;
  title: ReactNode;
  titleStyle?: CSSProperties;
  rightSlot?: ReactNode;
  tone?: PricingStackTone;
  children: ReactNode;
}

/**
 * Themed ScrollStack deck card wrapper with differentiated cosmic tints
 * across sections 01-05 on /pricing.
 */
export function PricingStackSection({
  id,
  stepNumber,
  eyebrow,
  title,
  titleStyle,
  rightSlot,
  tone = "violet",
  children,
}: PricingStackSectionProps) {
  const tokens = TONE_MAP[tone];

  return (
    <ScrollStackItem
      id={id}
      itemClassName="border backdrop-blur-2xl p-5 sm:p-7 md:p-9"
      style={tokens.cardStyle}
    >
      {/* Top Hairline Accent Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-10 h-px"
        style={tokens.topGlowStyle}
      />

      {/* Stack Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span
              className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold tracking-[0.18em] uppercase"
              style={tokens.badgeStyle}
            >
              Stack {stepNumber}
            </span>
            <span
              className="text-[11px] font-mono font-bold tracking-[0.18em] uppercase"
              style={{ color: tokens.eyebrowColor }}
            >
              {eyebrow}
            </span>
          </div>
          <h2
            className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-white"
            style={titleStyle}
          >
            {title}
          </h2>
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>

      <div className="space-y-6">{children}</div>
    </ScrollStackItem>
  );
}

const FEATURE_ICON_MAP: Record<string, LucideIcon> = {
  "Reels / month": Film,
  "Original posters / month": ImageIcon,
  "Story creatives / month": MessageSquare,
  "Planned shoots / month": Camera,
  "Content calendar": CalendarDays,
  "Scripting & captions": PenLine,
  "Instagram management": AtSign,
  "Facebook management": Users,
  "Competitor analysis": BarChart2,
  "Creative direction": Lightbulb,
  "Meta ad management": Megaphone,
  "WhatsApp / Meta lead ads": Send,
  "Enquiry tracking": TrendingUp,
  "Comment management / DM replies": MessageCircle,
  Retargeting: Target,
  "Performance reporting": BarChart3,
  "Revision rounds": RefreshCw,
  "Recommended engagement": Star,
};

const MATRIX_DIVIDER = "1px solid rgba(167, 139, 250, 0.22)";

/**
 * Bold side-by-side Retainer Comparison Matrix matching Ryzeworks' cosmic palette.
 */
export function RetainerComparisonMatrix() {
  return (
    <div
      className="overflow-x-auto rounded-2xl shadow-[0_20px_50px_rgba(8,4,23,0.65)]"
      style={{
        border: "1px solid rgba(167, 139, 250, 0.28)",
        background:
          "linear-gradient(180deg, rgba(16, 10, 38, 0.9) 0%, rgba(10, 6, 26, 0.96) 100%)",
      }}
    >
      <table className="w-full border-collapse min-w-[720px] font-sans">
        <thead>
          <tr style={{ borderBottom: MATRIX_DIVIDER }}>
            <th
              className="py-5 px-6 text-left align-middle"
              style={{
                borderRight: MATRIX_DIVIDER,
                width: "34%",
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "rgba(112, 66, 255, 0.22)",
                    border: "1px solid rgba(196, 165, 255, 0.35)",
                  }}
                >
                  <Box className="w-4 h-4 text-[#C4A5FF]" />
                </span>
                <span
                  className="text-white"
                  style={{ fontSize: "18px", fontWeight: 700 }}
                >
                  Deliverable / Capability
                </span>
              </div>
            </th>

            <th
              className="py-5 px-5 text-center align-middle"
              style={{ borderRight: MATRIX_DIVIDER, width: "22%" }}
            >
              <div
                className="text-white leading-tight"
                style={{ fontSize: "18px", fontWeight: 700 }}
              >
                Launch
              </div>
              <div
                className="mt-1 leading-none"
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#C4A5FF",
                }}
              >
                ₹19,900
              </div>
            </th>

            <th
              className="py-5 px-5 text-center align-middle relative"
              style={{
                borderRight: MATRIX_DIVIDER,
                width: "22%",
                background:
                  "linear-gradient(180deg, rgba(112, 66, 255, 0.34) 0%, rgba(112, 66, 255, 0.08) 100%)",
                boxShadow: "inset 0 2px 0 rgba(216, 180, 254, 0.85)",
              }}
            >
              <div
                className="text-white leading-tight"
                style={{ fontSize: "18px", fontWeight: 700 }}
              >
                Growth ★
              </div>
              <div
                className="mt-1 leading-none"
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#E9D5FF",
                }}
              >
                ₹34,900
              </div>
            </th>

            <th
              className="py-5 px-5 text-center align-middle"
              style={{ width: "22%" }}
            >
              <div
                className="text-white leading-tight"
                style={{ fontSize: "18px", fontWeight: 700 }}
              >
                Performance
              </div>
              <div
                className="mt-1 leading-none"
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#C4A5FF",
                }}
              >
                ₹49,900+
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          {PACKAGE_COMPARISON_ROWS.map((row) => {
            const Icon = FEATURE_ICON_MAP[row.feature] || Star;
            const isPrimaryHighlight =
              row.feature === "Performance reporting";
            const isSubtleHighlight = row.feature === "Meta ad management";

            return (
              <tr
                key={row.feature}
                className="transition-colors"
                style={{
                  borderBottom: MATRIX_DIVIDER,
                  background: isPrimaryHighlight
                    ? "linear-gradient(90deg, rgba(112, 66, 255, 0.32) 0%, rgba(112, 66, 255, 0.14) 50%, rgba(112, 66, 255, 0.28) 100%)"
                    : isSubtleHighlight
                    ? "rgba(112, 66, 255, 0.09)"
                    : undefined,
                  boxShadow: isPrimaryHighlight
                    ? "inset 0 0 0 1px rgba(196, 165, 255, 0.55)"
                    : undefined,
                }}
              >
                <td
                  className="py-3.5 px-6 text-left"
                  style={{ borderRight: MATRIX_DIVIDER }}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className="w-4 h-4 shrink-0"
                      style={{
                        color: isPrimaryHighlight ? "#E9D5FF" : "#B896FF",
                      }}
                    />
                    <span
                      className="text-white"
                      style={{
                        fontSize: "15px",
                        fontWeight: isPrimaryHighlight ? 700 : 500,
                      }}
                    >
                      {row.feature}
                    </span>
                  </div>
                </td>

                <td
                  className="py-3.5 px-5 text-center text-white/90"
                  style={{
                    borderRight: MATRIX_DIVIDER,
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  {row.launch}
                </td>

                <td
                  className="py-3.5 px-5 text-center text-white"
                  style={{
                    borderRight: MATRIX_DIVIDER,
                    fontSize: "16px",
                    fontWeight: 600,
                    backgroundColor: isPrimaryHighlight
                      ? undefined
                      : "rgba(112, 66, 255, 0.06)",
                  }}
                >
                  {row.growth}
                </td>

                <td
                  className="py-3.5 px-5 text-center text-white"
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  {row.performance}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export interface RetainerFlipCardProps {
  plan: RetainerPlan;
  isAdded: boolean;
  onSelect: (plan: RetainerPlan) => void;
}

/**
 * Compact 3D tilt-and-flip Retainer Tier Card for Stack 01:
 * Front shows tier name, pricing, and "Ideal For"; Back shows full deliverables list.
 */
export function RetainerFlipCard({
  plan,
  isAdded,
  onSelect,
}: RetainerFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const cardBackground = isAdded
    ? "linear-gradient(155deg, rgba(16, 60, 50, 0.96) 0%, rgba(10, 22, 34, 0.98) 100%)"
    : plan.isRecommended
    ? "linear-gradient(155deg, rgba(58, 30, 145, 0.97) 0%, rgba(22, 12, 62, 0.98) 60%, rgba(11, 7, 28, 0.99) 100%)"
    : plan.isEnterprise
    ? "linear-gradient(155deg, rgba(36, 26, 72, 0.96) 0%, rgba(14, 10, 32, 0.98) 100%)"
    : "linear-gradient(155deg, rgba(28, 16, 68, 0.96) 0%, rgba(12, 8, 30, 0.98) 100%)";

  const borderColor = isAdded
    ? "rgba(52, 211, 153, 0.65)"
    : plan.isRecommended
    ? "rgba(196, 165, 255, 0.72)"
    : plan.isEnterprise
    ? "rgba(196, 165, 255, 0.42)"
    : "rgba(139, 92, 246, 0.36)";

  const renderActionFooter = () => (
    <div className="pt-3.5 border-t border-white/10 space-y-1.5 shrink-0">
      <button
        type="button"
        onClick={() => onSelect(plan)}
        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
          plan.isEnterprise
            ? "bg-white text-[#080417] hover:bg-[#C4A5FF]"
            : isAdded
            ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/50 hover:bg-red-500/20 hover:text-red-200 hover:border-red-400/40"
            : "bg-white/[0.08] text-white border border-white/15 hover:bg-[#7042FF] hover:border-[#7042FF]"
        }`}
      >
        <span>
          {plan.isEnterprise
            ? "Request Enterprise Scope"
            : isAdded
            ? "Added (Remove)"
            : `Add ${plan.name}`}
        </span>
        {!isAdded && <ArrowRight className="w-3.5 h-3.5" />}
      </button>

      {plan.isEnterprise && (
        <Link
          href="/contact?plan=ryze-enterprise&type=enterprise"
          className="block text-center text-[11px] text-[#C4A5FF] hover:text-white underline-offset-4 hover:underline transition-colors"
        >
          Or open dedicated contact form →
        </Link>
      )}
    </div>
  );

  return (
    <FlipCard
      width="100%"
      height={405}
      radius={20}
      flipped={flipped}
      onFlipChange={setFlipped}
      tilt
      tiltMax={8}
      hoverScale={1.02}
      glare
      glareOpacity={0.22}
      glareRgb="196, 165, 255"
      background={cardBackground}
      borderColor={borderColor}
      shadowColor={plan.isRecommended ? "#7042ff" : "#1e085a"}
      shadowOpacity={plan.isRecommended ? 0.6 : 0.45}
      front={
        <div className="h-full flex flex-col justify-between p-5">
          <div>
            {/* Top Status & Flip Button */}
            <div className="flex items-center justify-between gap-2 mb-3.5 min-h-[26px]">
              <div className="flex items-center gap-1.5 flex-wrap">
                {plan.isRecommended ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#7042FF]/30 border border-[#C4A5FF]/45 text-[10px] font-bold tracking-[0.14em] uppercase text-[#C4A5FF]">
                    <Sparkles className="w-3 h-3" />
                    <span>Recommended</span>
                  </span>
                ) : plan.isEnterprise ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-[10px] font-bold tracking-[0.14em] uppercase text-zinc-200">
                    Custom Scope
                  </span>
                ) : null}
                {isAdded && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-bold uppercase text-emerald-300">
                    <Check className="w-3 h-3" />
                    Added
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/12 hover:border-[#C4A5FF]/50 hover:bg-[#7042FF]/25 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#C4A5FF] transition-colors cursor-pointer shrink-0"
              >
                <RotateCw className="w-3 h-3" />
                <span>Details</span>
              </button>
            </div>

            <p className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-zinc-400 truncate">
              {plan.tierLabel}
            </p>
            <h3 className="text-xl font-bold font-heading text-white mt-1">
              {plan.name}
            </h3>

            <div className="mt-3 flex items-baseline gap-1.5 flex-wrap">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {plan.priceDisplay}
              </span>
              <span className="text-xs text-zinc-400">{plan.billingLabel}</span>
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              + Applicable GST · 3-month recommended
            </p>

            {/* Concise Ideal For Block */}
            <div className="mt-4 rounded-xl bg-black/30 border border-white/[0.08] p-3">
              <span className="text-[#C4A5FF] font-mono font-semibold uppercase tracking-wider text-[10px] block mb-1">
                Ideal For
              </span>
              <p className="text-xs text-zinc-200 leading-relaxed line-clamp-3">
                {plan.idealFor}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-[10px] font-mono text-zinc-400 text-center">
              {plan.deliverables.length} deliverables · Click card to flip ↻
            </p>
            {renderActionFooter()}
          </div>
        </div>
      }
      back={
        <div className="h-full flex flex-col justify-between p-5">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10 shrink-0">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white truncate">
                {plan.name}
              </h3>
              <p className="text-xs font-extrabold text-[#C4A5FF]">
                {plan.priceDisplay}
                <span className="font-normal text-zinc-400">
                  {" "}
                  {plan.billingLabel}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/12 hover:border-[#C4A5FF]/50 hover:bg-[#7042FF]/25 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#C4A5FF] transition-colors cursor-pointer shrink-0"
            >
              <RotateCw className="w-3 h-3" />
              <span>Front</span>
            </button>
          </div>

          {/* Scrollable Full Deliverables Checklist */}
          <div
            data-no-flip="true"
            className="flex-1 min-h-0 overflow-y-auto py-3 pr-1 space-y-2.5"
          >
            <p className="text-[11px] text-zinc-400 leading-snug">
              <span className="text-[#C4A5FF] font-semibold">Objective: </span>
              {plan.primaryObjective}
            </p>

            <ul className="space-y-1.5">
              {plan.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[11.5px] text-zinc-200 leading-snug"
                >
                  <Check className="w-3.5 h-3.5 text-[#C4A5FF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {renderActionFooter()}
        </div>
      }
    />
  );
}
