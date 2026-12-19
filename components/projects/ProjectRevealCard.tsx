"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Maximize2, X } from "lucide-react";
import type { Project } from "@/types";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import "@/components/ui/ProjectRevealCard.css";

export type ProjectRevealVariant = "home-desktop" | "work-desktop" | "work-mobile";

interface ProjectRevealCardProps {
  project: Project;
  variant: ProjectRevealVariant;
  className?: string;
}

const INDUSTRY_BADGE_COLORS: Record<string, string> = {
  "narchuvai-foods": "text-[#EAB308] border-[#D99B4E]/35 bg-[#1C160C]/80",
  "sri-pragyaa": "text-[#C4A5FF] border-[#C4A5FF]/35 bg-[#18132E]/85",
  eththisai: "text-[#4ADE80] border-[#4ADE80]/35 bg-[#0D1E16]/80",
  "china-india-business-bridge": "text-[#60A5FA] border-[#60A5FA]/35 bg-[#0E182A]/80",
  nostic: "text-orange-300 border-orange-400/35 bg-[#20130C]/80",
  vazhiyoram: "text-amber-300 border-amber-400/35 bg-[#1D170B]/80",
  "happy-break": "text-lime-300 border-lime-400/35 bg-[#131D0E]/80",
};

export const ProjectRevealCard: React.FC<ProjectRevealCardProps> = ({
  project,
  variant,
  className = "",
}) => {
  const [revealed, setRevealed] = useState(false);

  const slugKey = project.slug.toLowerCase();
  const industryBadgeStyle =
    INDUSTRY_BADGE_COLORS[slugKey] ||
    "text-[#C4A5FF] border-[#C4A5FF]/35 bg-[#18132E]/85";
  const hasHeroImage = Boolean(project.heroImage && project.heroImage.length > 0);
  const shortIndustryLabel = project.linkText.replace(/\s*→\s*$/, "");

  const isHomeDesktop = variant === "home-desktop";
  const isWorkDesktop = variant === "work-desktop";
  const isWorkMobile = variant === "work-mobile";

  const heightClass = isHomeDesktop
    ? "h-[350px]"
    : isWorkDesktop
      ? "h-[405px]"
      : "h-[430px]";

  const displayTags = isHomeDesktop
    ? project.tags.slice(0, 3)
    : isWorkMobile
      ? project.tags.slice(0, 5)
      : project.tags.slice(0, 8);

  const ctaLabel = isHomeDesktop
    ? shortIndustryLabel
    : isWorkDesktop
      ? "View Full Project Case"
      : "View Project Case";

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
      className={`project-reveal-card group ${heightClass} w-full cursor-pointer select-none ${className}`}
    >
      {/* DEFAULT COVER VIEW */}
      <div className="project-reveal-card__cover">
        {hasHeroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.heroImage}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <ProjectMockup slug={project.slug} className="w-full h-full" />
        )}

        {/* Top-left frosted industry badge */}
        <div className="relative z-10 p-4 sm:p-5 flex items-start justify-between">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full backdrop-blur-md border font-mono ${
              isWorkDesktop ? "text-[10px] uppercase tracking-wider" : "text-[11px]"
            } font-medium ${industryBadgeStyle}`}
          >
            {isWorkDesktop ? project.industry.toUpperCase() : project.industry}
          </span>
        </div>

        {/* Bottom frosted dark bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 bg-[linear-gradient(180deg,rgba(9,6,18,0.68)_0%,rgba(9,6,18,0.92)_100%)] backdrop-blur-md border-t border-white/12 px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[18px] sm:text-[20px] leading-[24px] font-bold text-white tracking-[-0.015em] truncate">
              {project.title}
            </h3>
            <p className="text-[12px] sm:text-[13px] leading-[18px] text-zinc-300/90 truncate mt-0.5">
              {project.category}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealed(true);
            }}
            aria-label={`Reveal details for ${project.title}`}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 bg-white/[0.06] text-white/90 hover:border-[#C4A5FF] hover:text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* HOVER / TAP REVEALED DETAILS VIEW (3D bottom-hinge rotateX(-90deg -> 0deg)) */}
      <div
        className={`project-reveal-card__content flex flex-col justify-between ${
          isHomeDesktop ? "p-5 sm:p-6" : isWorkDesktop ? "p-6 sm:p-7" : "p-5"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_80%_0%,rgba(124,58,237,0.16),transparent_72%)]"
        />

        <div className="relative z-10 flex flex-col gap-2">
          {/* Header Row: Industry Pill + Verified Outcome Badge / Mobile Close */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full border font-mono ${
                isHomeDesktop
                  ? "text-[11px]"
                  : "text-[10px] uppercase tracking-wider"
              } font-medium ${industryBadgeStyle} max-w-[68%] truncate`}
            >
              {isHomeDesktop ? project.industry : project.industry.toUpperCase()}
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              {!isHomeDesktop && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/35 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                  VERIFIED OUTCOME
                </span>
              )}
              {revealed && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setRevealed(false);
                  }}
                  aria-label={`Close details for ${project.title}`}
                  className="md:hidden w-7 h-7 rounded-full border border-white/15 bg-white/[0.06] text-zinc-300 hover:text-white flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <h3
            className={`${
              isHomeDesktop
                ? "text-[20px] leading-[25px]"
                : "text-[21px] sm:text-[23px] leading-[27px]"
            } font-bold text-white tracking-[-0.02em] mt-0.5`}
          >
            {project.title}
          </h3>

          {isWorkDesktop ? (
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#A78BFA] truncate">
              {project.client} <span className="text-zinc-500">{"//"}</span> {project.category}
            </p>
          ) : (
            <p className="text-[12px] sm:text-[13px] leading-[18px] font-medium text-[#A78BFA] truncate">
              {project.category}
            </p>
          )}

          <p
            className={`text-[12px] sm:text-[13px] leading-[19px] text-zinc-300 ${
              isHomeDesktop ? "line-clamp-3" : "line-clamp-3"
            }`}
          >
            {project.description}
          </p>
        </div>

        {/* Tags + Full-width CTA */}
        <div className="relative z-10 flex flex-col gap-3 pt-2">
          {displayTags.length > 0 && (
            <div
              className={
                isWorkMobile
                  ? "flex flex-col items-start gap-1.5"
                  : "flex flex-wrap gap-1.5"
              }
            >
              {displayTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/12 text-[10px] sm:text-[11px] leading-[14px] text-zinc-200 max-w-full"
                >
                  {!isHomeDesktop && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">{tag}</span>
                </span>
              ))}
            </div>
          )}

          <Link
            href={`/projects/${project.slug}`}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 ${
              isHomeDesktop ? "rounded-full" : "rounded-xl"
            } bg-[linear-gradient(135deg,#7C3AED_0%,#6338F7_100%)] text-white text-[12px] sm:text-[13px] leading-[16px] font-semibold shadow-[0_8px_24px_-6px_rgba(124,58,237,0.65)] hover:brightness-110 transition-all duration-150`}
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
