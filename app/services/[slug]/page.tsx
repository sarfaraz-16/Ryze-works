import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SERVICES_DATA, FEATURED_PROJECTS } from "@/data/siteData";
import { createClient, createAdminClient } from "@/lib/supabase/server";
import { Project } from "@/types";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Layers,
  Video,
  Share2,
  PenTool,
  Users,
  TrendingUp,
  Code2,
  Clapperboard,
  Target,
  Brain,
  Zap,
  CheckCircle2,
  LucideIcon
} from "lucide-react";

export const revalidate = 3600;

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const DISCIPLINE_GLOWS: Record<string, string> = {
  "video-production": "rgba(168, 85, 247, 0.22)",
  "social-media-handling": "rgba(6, 182, 212, 0.20)",
  branding: "rgba(245, 158, 11, 0.20)",
  "creative-design": "rgba(236, 72, 153, 0.20)",
  "influencer-marketing": "rgba(16, 185, 129, 0.20)",
  "performance-marketing": "rgba(245, 158, 11, 0.20)",
  "website-building": "rgba(6, 182, 212, 0.20)",
  "ad-films-commercial-production": "rgba(244, 63, 94, 0.20)",
  "creative-strategy-campaign": "rgba(168, 85, 247, 0.22)",
  "social-media-content-creation": "rgba(139, 92, 246, 0.22)",
};

const ICON_MAP: Record<string, LucideIcon> = {
  Video,
  Share2,
  Sparkles,
  PenTool,
  Users,
  TrendingUp,
  Code2,
  Clapperboard,
  Target,
  Layers,
  Brain,
  Zap,
};

export async function generateStaticParams() {
  const staticSlugs = SERVICES_DATA.map((service) => ({ slug: service.slug }));
  try {
    const supabase = createAdminClient() || (await createClient());
    if (supabase) {
      const { data } = await supabase.from("services").select("slug").eq("status", "published");
      if (data && data.length > 0) {
        const merged = new Set([...staticSlugs.map((s) => s.slug), ...data.map((s) => s.slug)]);
        return Array.from(merged).map((slug) => ({ slug }));
      }
    }
  } catch (err) {
    console.warn("generateStaticParams services fallback:", err);
  }
  return staticSlugs;
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const staticService = SERVICES_DATA.find((s) => s.slug === slug);
  let service = staticService;

  let linkedProjects: Array<{
    id: string;
    title: string;
    slug: string;
    client: string;
    category: string;
    industry: string;
    description: string;
    hero_image?: string;
    tags?: string[];
  }> = [];

  try {
    const supabase = createAdminClient() || (await createClient());
    if (supabase) {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .single();

      if (!error && data) {
        service = {
          ...(staticService || {}),
          id: data.id,
          slug: data.slug,
          name: data.name,
          tagline: data.tagline || staticService?.tagline || "",
          group: data.group_name || data.group || staticService?.group || "Strategy",
          icon: data.icon || staticService?.icon || "Sparkles",
          description: data.description,
          deliverables: data.deliverables || staticService?.deliverables || [],
        };

        const { data: psData } = await supabase
          .from("project_services")
          .select("projects(id, title, slug, client, category, industry, description, hero_image, tags)")
          .eq("service_id", data.id);

        if (psData && Array.isArray(psData)) {
          linkedProjects = psData
            .map((item: any) => item.projects)
            .filter(Boolean as any);
        }
      }
    }
  } catch (err) {
    console.warn("ServiceDetailPage fetch fallback:", err);
  }

  if (!service) {
    notFound();
  }

  const glowColor =
    DISCIPLINE_GLOWS[service.slug.toLowerCase()] || "rgba(168, 85, 247, 0.20)";
  const IconComponent = ICON_MAP[service.icon || ""] || Sparkles;

  const finalProjects: Project[] =
    linkedProjects.length > 0
      ? linkedProjects.map((p: any) => ({
          id: p.id || `project-${p.slug}`,
          slug: p.slug,
          title: p.title || p.slug.toUpperCase(),
          client: p.client || p.title,
          category: p.category || "Portfolio",
          industry: p.industry || "Brand",
          description: p.description || "",
          heroImage: p.hero_image || p.heroImage || `/images/projects/${p.slug}.jpg`,
          tags: p.tags || [],
          isFeatured: true,
          linkText: "Explore Project →",
        }))
      : FEATURED_PROJECTS.slice(0, 2);

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#030014]/40 text-zinc-100 overflow-x-hidden relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.22),transparent)] pointer-events-none" />

      <section className="pt-36 pb-24 max-w-6xl mx-auto px-6 relative z-10">
        {/* Back Link */}
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO ALL SERVICES</span>
        </Link>

        {/* Header & Emblem */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono text-[#B896FF] uppercase tracking-widest mb-3 font-medium flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#B896FF]" />
              {service.category || service.group} {"//"} SERVICE OVERVIEW
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-[-0.01em] text-white mb-4">
              {service.name}
            </h1>
            <p className="text-base sm:text-lg text-violet-300 font-medium mb-4">
              {service.tagline}
            </p>
            <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Luminous Discipline Emblem Badge */}
          <div className="relative rounded-3xl bg-[#0B0813]/60 backdrop-blur-xl border border-white/10 p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-2xl shadow-black/60 min-w-[280px] shrink-0 overflow-hidden group">
            {service.bgImage && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
                <Image
                  src={service.bgImage}
                  alt=""
                  fill
                  sizes="320px"
                  className="object-cover object-center opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-[#0B0813]/70" />
              </div>
            )}
            <div
              className="absolute inset-0 pointer-events-none rounded-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 z-[1]"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${glowColor} 0%, transparent 70%)`,
              }}
            />
            <div className="relative z-10 w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-4">
              <div className="absolute inset-2 rounded-full border border-violet-500/30 animate-pulse" />
              <IconComponent className="w-9 h-9 text-[#B896FF]" />
            </div>
            <div className="relative z-10 font-mono text-[10px] tracking-widest uppercase text-[#B896FF] font-semibold mb-1">
              {service.category || service.group}
            </div>
            <div className="relative z-10 text-xs text-zinc-300 font-medium mb-3">
              Ryzeworks Creative &amp; Strategy Practice
            </div>
            <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <span>SERVICE AVAILABLE</span>
            </div>
          </div>
        </div>

        {/* Section 6 Problem, Target Clients & Approach Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <div className="rounded-2xl bg-[#0B0813]/70 border border-white/10 p-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-violet-400 block mb-2">
              Problem / Client Need
            </span>
            <p className="text-sm text-zinc-200 leading-relaxed">
              {service.problem || "Building a clear, consistent and high-impact market presence."}
            </p>
          </div>
          <div className="rounded-2xl bg-[#0B0813]/70 border border-white/10 p-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-violet-400 block mb-2">
              Target Clients
            </span>
            <p className="text-sm text-zinc-200 leading-relaxed">
              {service.targetClients || "Brands and growing businesses seeking strategic creative execution."}
            </p>
          </div>
          <div className="rounded-2xl bg-[#0B0813]/70 border border-white/10 p-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-violet-400 block mb-2">
              Ryzeworks Approach
            </span>
            <p className="text-sm text-zinc-200 leading-relaxed">
              {service.approach || "Align the work with brand objectives, audience and agreed scope."}
            </p>
          </div>
        </div>

        {/* Process & Typical Deliverables */}
        <div className="rounded-3xl bg-[#0B0813]/70 backdrop-blur-xl border border-white/10 hover:border-violet-500/40 shadow-2xl shadow-black/60 p-8 sm:p-12 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-300 relative overflow-hidden group">
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 z-0"
            style={{
              background: `radial-gradient(ellipse 70% 60% at 88% 12%, ${glowColor} 0%, transparent 70%)`,
            }}
          />

          {/* Left: Process Workflow */}
          <div className="lg:col-span-6 relative z-10">
            <div className="font-mono text-[11px] font-medium tracking-wider uppercase text-[#B896FF] mb-2">
              PROPOSED WORKFLOW
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6 leading-snug">
              4-Stage Execution Process
            </h2>
            <div className="space-y-3 mb-8">
              {(service.process && service.process.length > 0
                ? service.process
                : ["Discovery & brief", "Concept & strategy", "Production & execution", "Review & delivery"]
              ).map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.03] border border-white/10"
                >
                  <span className="w-7 h-7 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-zinc-200 capitalize">{step}</span>
                </div>
              ))}
            </div>
            <Link
              href={service.ctaHref || "/contact"}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider bg-violet-600/20 border border-violet-500/40 text-violet-200 hover:bg-violet-600 hover:text-white transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)] group/btn w-fit"
            >
              <span>{service.ctaText || "Discuss Your Project"}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right: Typical Deliverables */}
          <div className="lg:col-span-6 bg-black/30 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/5 relative z-10">
            <div className="text-[10px] font-mono font-medium uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-violet-400" />
              <span>TYPICAL DELIVERABLES</span>
            </div>
            <div className="grid grid-cols-1 gap-3.5">
              {service.deliverables.map((d) => (
                <div
                  key={d}
                  className="bg-white/[0.04] border border-white/10 hover:border-violet-500/30 hover:bg-violet-950/20 rounded-xl p-4 transition-all group/chip flex items-center gap-3 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0" />
                  <span className="text-sm font-semibold text-white group-hover/chip:text-violet-200 transition-colors">
                    {d}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamically Linked Projects */}
        {finalProjects.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/[0.08]">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#B896FF] flex items-center gap-2 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>RELEVANT PORTFOLIO WORK // {service.name.toUpperCase()}</span>
              </div>
              <Link
                href="/projects"
                className="text-xs font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {finalProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div className="relative rounded-3xl bg-[#0B0813]/70 backdrop-blur-xl border border-white/10 hover:border-violet-500/30 p-8 sm:p-10 shadow-2xl shadow-black/60 overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 transition-all">
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl opacity-50 z-0"
            style={{
              background: `radial-gradient(ellipse 70% 50% at 50% 0%, ${glowColor} 0%, transparent 70%)`,
            }}
          />

          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2 leading-snug">
              Interested in {service.name}?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 font-normal">
              Reach out to our Mandaveli, Chennai team to align scope, timeline, and objectives.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 relative z-10">
            <Link
              href={service.ctaHref || "/contact"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold tracking-wider text-white bg-violet-600 hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all"
            >
              <span>{service.ctaText || "Discuss Your Project"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}
