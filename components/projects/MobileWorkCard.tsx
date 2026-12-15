"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Project } from "@/types";

interface MobileWorkCardProps {
  project: Project;
}

interface CardTheme {
  glowBg: string;
  borderClass: string;
  industryBadgeClass: string;
}

const SLUG_THEMES: Record<string, CardTheme> = {
  "narchuvai-foods": {
    glowBg:
      "radial-gradient(circle at 82% 0%, rgba(245, 158, 11, 0.28) 0%, transparent 62%), radial-gradient(circle at 12% 0%, rgba(245, 158, 11, 0.14) 0%, transparent 48%), #0D0B16",
    borderClass: "border-amber-500/35",
    industryBadgeClass: "border-[#A78BFA]/40 bg-[#6D28D9]/15 text-[#A78BFA]",
  },
  "sri-pragyaa": {
    glowBg:
      "radial-gradient(circle at 82% 0%, rgba(168, 85, 247, 0.30) 0%, transparent 62%), radial-gradient(circle at 12% 0%, rgba(109, 40, 217, 0.18) 0%, transparent 48%), #0D0B16",
    borderClass: "border-purple-500/35",
    industryBadgeClass: "border-[#A78BFA]/40 bg-[#6D28D9]/15 text-[#A78BFA]",
  },
  eththisai: {
    glowBg:
      "radial-gradient(circle at 82% 0%, rgba(20, 184, 166, 0.28) 0%, transparent 62%), radial-gradient(circle at 12% 0%, rgba(20, 184, 166, 0.14) 0%, transparent 48%), #0D0B16",
    borderClass: "border-teal-500/35",
    industryBadgeClass: "border-teal-500/45 bg-teal-500/15 text-teal-400",
  },
  "china-india-business-bridge": {
    glowBg:
      "radial-gradient(circle at 82% 0%, rgba(59, 130, 246, 0.28) 0%, transparent 62%), radial-gradient(circle at 12% 0%, rgba(59, 130, 246, 0.14) 0%, transparent 48%), #0D0B16",
    borderClass: "border-blue-500/35",
    industryBadgeClass: "border-blue-500/45 bg-blue-500/20 text-[#F5F3FF]",
  },
  nostic: {
    glowBg:
      "radial-gradient(circle at 82% 0%, rgba(249, 115, 22, 0.28) 0%, transparent 62%), radial-gradient(circle at 12% 0%, rgba(249, 115, 22, 0.14) 0%, transparent 48%), #0D0B16",
    borderClass: "border-orange-500/35",
    industryBadgeClass: "border-orange-400/45 bg-orange-500/15 text-orange-300",
  },
  vazhiyoram: {
    glowBg:
      "radial-gradient(circle at 82% 0%, rgba(234, 179, 8, 0.28) 0%, transparent 62%), radial-gradient(circle at 12% 0%, rgba(234, 179, 8, 0.14) 0%, transparent 48%), #0D0B16",
    borderClass: "border-amber-500/35",
    industryBadgeClass: "border-amber-400/45 bg-amber-500/15 text-amber-200",
  },
};

export const MobileWorkCard: React.FC<MobileWorkCardProps> = ({ project }) => {
  const slugKey = project.slug.toLowerCase();
  const theme = SLUG_THEMES[slugKey] ?? SLUG_THEMES["sri-pragyaa"];

  return (
    <Link
      href={`/projects/${project.slug}`}
      style={{ background: theme.glowBg }}
      className={`group relative flex flex-col justify-between rounded-[16px] border ${theme.borderClass} p-3.5 overflow-hidden h-full`}
    >
      <div>
        <span
          className={`inline-block rounded-full border px-2 py-0.5 text-[10px] leading-[13px] tracking-[0.5px] font-semibold uppercase mb-2 ${theme.industryBadgeClass}`}
        >
          {project.industry}
        </span>

        <h2 className="font-display text-[16px] leading-[20px] tracking-[-0.15px] font-bold text-[#F5F3FF] mb-0.5">
          {project.title}
        </h2>

        <p className="text-[11px] leading-[15px] font-medium text-[#A78BFA] mb-2">
          {project.category}
        </p>

        <p className="text-[12px] leading-[17px] text-[#B4B1C0] line-clamp-2 mb-3">
          {project.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] mt-auto">
        <span className="text-[11px] leading-[14px] tracking-[0.4px] font-semibold text-[#F5F3FF] group-hover:text-[#A78BFA] transition-colors duration-150">
          View Project Case
        </span>
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#141122] border border-[#6D28D9]/60 text-[#A78BFA] group-hover:bg-[#6D28D9] group-hover:text-white transition-colors duration-150 shrink-0"
        >
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
  );
};

export default MobileWorkCard;
