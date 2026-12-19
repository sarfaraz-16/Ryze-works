"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  Clapperboard,
  Code2,
  Maximize2,
  PenTool,
  Play,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import type { Service } from "@/types";
import "./ServiceRevealCard.css";

interface ServiceRevealCardProps {
  service: Service;
  index: number;
  variant?: "default" | "compact";
  className?: string;
}

function renderServiceGlyph(slug: string, iconName?: string) {
  const cls = "w-5 h-5 text-[#C4A5FF] shrink-0";
  switch (slug) {
    case "video-production":
      return <Play className={cls} aria-hidden="true" />;
    case "social-media-handling":
      return <Share2 className={cls} aria-hidden="true" />;
    case "branding":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "creative-design":
      return <PenTool className={cls} aria-hidden="true" />;
    case "influencer-marketing":
      return <Users className={cls} aria-hidden="true" />;
    case "performance-marketing":
      return <BarChart3 className={cls} aria-hidden="true" />;
    case "website-building":
      return <Code2 className={cls} aria-hidden="true" />;
    case "ad-films-commercial-production":
      return <Clapperboard className={cls} aria-hidden="true" />;
    case "creative-strategy-campaign":
      return <Target className={cls} aria-hidden="true" />;
    case "social-media-content-creation":
      return <TrendingUp className={cls} aria-hidden="true" />;
    default:
      if (iconName === "Video") return <Play className={cls} aria-hidden="true" />;
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export const ServiceRevealCard: React.FC<ServiceRevealCardProps> = ({
  service,
  index,
  variant = "default",
  className = "",
}) => {
  const [revealed, setRevealed] = useState(false);

  const num = service.num || String(index + 1).padStart(2, "0");
  const category = (service.category || service.group || "Service").toUpperCase();
  const isCompact = variant === "compact";
  const isFeatured = num === "03";
  const deliverables = (service.deliverables || []).slice(0, isCompact ? 3 : 4);

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.target instanceof HTMLElement && e.target.closest("a, button")) {
      return;
    }
    setRevealed((prev) => !prev);
  };

  return (
    <article
      data-revealed={revealed ? "true" : "false"}
      data-cursor="VIEW"
      onClick={handleCardClick}
      className={`service-reveal-card group ${
        isFeatured ? "service-reveal-card--featured" : ""
      } ${
        isCompact ? "h-[344px]" : "h-[352px] sm:h-[384px]"
      } w-full cursor-pointer select-none ${className}`}
    >
      {/* DEFAULT COVER VIEW: Full crisp studio visual + frosted badge & bottom title bar */}
      <div className="service-reveal-card__cover">
        {service.bgImage ? (
          <Image
            src={service.bgImage}
            alt={service.name}
            fill
            sizes={
              isCompact
                ? "(max-width: 768px) 92vw, 25vw"
                : "(max-width: 640px) 94vw, 50vw"
            }
            className="object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#18132E_0%,#0B0813_100%)]" />
        )}

        {/* Top-left floating category badge */}
        <div className="relative z-10 p-4 sm:p-5 flex items-start justify-between">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#090612]/72 backdrop-blur-md border border-white/15 font-mono text-[10px] sm:text-[11px] leading-[15px] tracking-[1.2px] font-medium uppercase text-[#F5F3FF]">
            {num} &middot; {category}
          </span>
        </div>

        {/* Bottom frosted glass title bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 bg-[linear-gradient(180deg,rgba(9,6,18,0.65)_0%,rgba(9,6,18,0.9)_100%)] backdrop-blur-md border-t border-white/12 px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3
              className={`${
                isCompact
                  ? "text-[16px] leading-[21px]"
                  : "text-[18px] sm:text-[21px] leading-[25px]"
              } font-bold text-white tracking-[-0.015em] truncate`}
            >
              {service.name}
            </h3>
            <p
              className={`${
                isCompact ? "text-[11px] leading-[15px]" : "text-[12px] sm:text-[13px] leading-[18px]"
              } text-zinc-300/90 truncate mt-0.5`}
            >
              {service.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealed(true);
            }}
            aria-label={`Reveal details for ${service.name}`}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 bg-white/[0.06] text-white/90 hover:border-[#C4A5FF] hover:text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* HOVER / TAP REVEALED DETAILS VIEW (Oblique -45deg -> 0deg transition) */}
      <div
        className={`service-reveal-card__content flex flex-col justify-between ${
          isCompact ? "p-4 sm:p-5" : "p-5 sm:p-7"
        }`}
      >
        {/* Subtle top-right ambient purple glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_80%_0%,rgba(124,58,237,0.18),transparent_72%)]"
        />

        <div className="relative z-10 flex flex-col gap-2 sm:gap-2.5">
          {/* Header Row: Electric Violet Pill + Glyph / Mobile Close */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#5B21B6]/35 border border-[#8B5CF6]/60 font-mono text-[10px] sm:text-[11px] leading-[15px] tracking-[1.2px] font-semibold uppercase text-[#DDD6FE]">
              {num} &middot; {category}
            </span>

            <div className="flex items-center gap-2">
              {renderServiceGlyph(service.slug, service.icon)}
              {revealed && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setRevealed(false);
                  }}
                  aria-label={`Close details for ${service.name}`}
                  className="md:hidden w-7 h-7 rounded-full border border-white/15 bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <h3
            className={`${
              isCompact
                ? "text-[16px] leading-[21px]"
                : "text-[20px] sm:text-[23px] leading-[27px]"
            } font-bold text-white tracking-[-0.02em] mt-0.5`}
          >
            {service.name}
          </h3>

          <p
            className={`${
              isCompact
                ? "text-[12px] leading-[16px] line-clamp-1"
                : "text-[13px] sm:text-[14px] leading-[19px]"
            } font-medium text-[#A78BFA]`}
          >
            {service.tagline}
          </p>

          <p
            className={`${
              isCompact
                ? "text-[11.5px] leading-[16px] line-clamp-2"
                : "text-[13px] sm:text-[14px] leading-[20px] line-clamp-4"
            } text-zinc-300`}
          >
            {service.description}
          </p>
        </div>

        {/* Bottom Deliverables + Vibrant Violet CTA */}
        <div className="relative z-10 flex flex-col gap-2.5 pt-2 shrink-0">
          {deliverables.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {deliverables.map((d) => (
                <span
                  key={d}
                  className={`inline-flex items-center gap-1 rounded-full bg-white/[0.05] border border-white/12 text-zinc-200 font-medium ${
                    isCompact
                      ? "px-2 py-0.5 text-[10px] leading-[14px]"
                      : "px-2.5 py-1 text-[10px] sm:text-[11px] leading-[14px]"
                  }`}
                >
                  <Check className="w-3 h-3 text-[#A78BFA] shrink-0" aria-hidden="true" />
                  <span>{d}</span>
                </span>
              ))}
            </div>
          )}

          <Link
            href={`/services/${service.slug}`}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 ${
              isCompact ? "py-2 text-[12px]" : "py-2.5 sm:py-3 text-[12px] sm:text-[13px]"
            } rounded-xl bg-[linear-gradient(135deg,#7C3AED_0%,#6338F7_100%)] text-white leading-[16px] font-semibold shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] hover:brightness-110 transition-all duration-150`}
          >
            <span>Explore Service</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
