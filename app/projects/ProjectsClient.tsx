"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProjectRevealCard } from "@/components/projects/ProjectRevealCard";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { ArrowRight, Search, X, SearchX } from "lucide-react";
import { motion } from "framer-motion";
import { Project } from "@/types";

interface ProjectsClientProps {
  initialProjects: Project[];
}

export function ProjectsClient({ initialProjects }: ProjectsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("ALL");

  const industries = ["ALL", ...Array.from(new Set(initialProjects.map((p) => p.industry).filter(Boolean)))];

  const filteredProjects = initialProjects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry =
      selectedIndustry === "ALL" || p.industry.toLowerCase() === selectedIndustry.toLowerCase();
    return matchesSearch && matchesIndustry;
  });

  return (
    <>
      {/* Mobile Horizontal Filter Pills + Search (< md) */}
      <div className="md:hidden flex flex-col gap-3 mb-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {industries.map((ind) => {
            const isActive = selectedIndustry === ind;
            const label = ind === "ALL" ? `All (${initialProjects.length})` : ind;
            return (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap border transition-all cursor-pointer select-none ${
                  isActive
                    ? "bg-[linear-gradient(135deg,#7C3AED_0%,#6338F7_100%)] text-white border-transparent font-semibold shadow-[0_0_16px_rgba(124,58,237,0.45)]"
                    : "bg-[#0B0813]/90 border-white/12 text-zinc-300 hover:border-white/25"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="relative group w-full">
          <div className="bg-[#0B0813]/90 border border-white/12 focus-within:border-violet-500/60 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 transition-all w-full">
            <Search className="w-4 h-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full bg-transparent text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="p-0.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Unified Obsidian Filter & Search Bar (>= md) */}
      <div className="hidden md:flex bg-[#0B0813]/95 border border-white/10 rounded-2xl p-2 sm:p-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex-col md:flex-row md:items-center md:justify-between gap-3 relative my-8">
        {/* Interactive Filter Tabs with Framer Motion Sliding Active Pill */}
        <div className="flex flex-wrap items-center gap-1.5 relative">
          {industries.map((ind) => {
            const isActive = selectedIndustry === ind;
            return (
              <button
                key={ind}
                onClick={() => setSelectedIndustry(ind)}
                className={`relative px-4 py-2 text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer select-none font-medium ${
                  isActive ? "text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilterPill"
                    className="absolute inset-0 bg-violet-600/30 border border-violet-500/50 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.3)] -z-0"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{ind}</span>
              </button>
            );
          })}
        </div>

        {/* Polished Search Dock with Focus Glow & Clear Trigger */}
        <div className="relative group w-full md:w-64">
          <div className="bg-white/[0.03] border border-white/10 hover:border-white/20 focus-within:border-violet-500/60 focus-within:shadow-[0_0_20px_rgba(139,92,246,0.2)] rounded-xl px-3.5 py-2 flex items-center gap-2.5 transition-all w-full">
            <Search className="w-4 h-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by client or discipline..."
              className="w-full bg-transparent text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="p-0.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid or High-End Obsidian Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="bg-[#0B0813]/95 border border-white/10 rounded-3xl p-12 text-center my-8 shadow-2xl shadow-black/60 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-4 shadow-[0_0_25px_rgba(139,92,246,0.15)]">
            <SearchX className="text-violet-400/80 w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No matching project case studies found</h3>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto mb-6 leading-relaxed">
            We couldn&apos;t find any verified client outcomes matching &ldquo;{searchQuery || selectedIndustry}&rdquo;.
          </p>
          <button
            onClick={() => {
              setSelectedIndustry("ALL");
              setSearchQuery("");
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 hover:border-violet-500/40 transition-all cursor-pointer shadow-lg"
          >
            Reset Filters &amp; Search
          </button>
        </div>
      ) : (
        <>
          {/* Mobile 2-Col Compact Poster Grid + Full-Width Odd Final Row (< md) */}
          <div className="grid grid-cols-2 gap-3 mb-10 md:hidden">
            {filteredProjects.map((project, idx) => {
              const isOddLast =
                idx === filteredProjects.length - 1 && filteredProjects.length % 2 === 1;
              const hasHeroImage = Boolean(project.heroImage && project.heroImage.length > 0);

              if (isOddLast) {
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="col-span-2 group rounded-2xl bg-[#0B0813]/92 border border-white/12 hover:border-[#8B5CF6]/60 p-2.5 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-black/40 border border-white/10 shrink-0 relative">
                      {hasHeroImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={project.heroImage}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <ProjectMockup slug={project.slug} className="w-full h-full scale-[0.75]" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="text-[15px] leading-[19px] font-bold text-white group-hover:text-[#C4A5FF] transition-colors truncate">
                        {project.title}
                      </h2>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] leading-[14px] text-zinc-300 truncate max-w-full">
                        {project.industry}
                      </span>
                    </div>

                    <ArrowRight
                      className="w-4 h-4 text-zinc-400 group-hover:text-[#C4A5FF] group-hover:translate-x-0.5 transition-all shrink-0 mr-1"
                      aria-hidden="true"
                    />
                  </Link>
                );
              }

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group relative aspect-[4/4.2] rounded-2xl overflow-hidden border border-white/12 hover:border-[#8B5CF6]/70 bg-[#0B0813] transition-colors"
                >
                  {hasHeroImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <ProjectMockup slug={project.slug} className="w-full h-full" />
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#090612]/95 via-[#090612]/55 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 z-10 bg-[#090612]/92 backdrop-blur-md border-t border-white/12 px-2.5 py-2.5 flex flex-col gap-1">
                    <span className="inline-flex self-start max-w-full px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/12 text-[9.5px] leading-[13px] font-medium text-[#DDD6FE] truncate">
                      {project.industry}
                    </span>

                    <div className="flex items-center justify-between gap-1.5">
                      <h2 className="text-[13px] leading-[17px] font-bold text-white group-hover:text-[#C4A5FF] transition-colors truncate">
                        {project.title}
                      </h2>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#C4A5FF] group-hover:translate-x-0.5 transition-transform shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Desktop interactive 3D reveal cards (>= md) */}
          <div className="hidden md:grid md:grid-cols-2 gap-8 mb-20">
            {filteredProjects.map((project) => (
              <ProjectRevealCard
                key={project.id}
                project={project}
                variant="work-desktop"
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}
