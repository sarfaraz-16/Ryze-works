import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ARTICLES_DATA } from "@/data/siteData";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, Clock, Calendar } from "lucide-react";

export const revalidate = 3600;

interface InsightPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase.from("articles").select("slug").eq("status", "published");
      if (data && data.length > 0) {
        return data.map((art) => ({ slug: art.slug }));
      }
    }
  } catch (err) {
    console.warn("generateStaticParams articles fallback:", err);
  }
  return ARTICLES_DATA.map((art) => ({
    slug: art.slug,
  }));
}

export default async function InsightDetailPage({ params }: InsightPageProps) {
  const { slug } = await params;
  let article = ARTICLES_DATA.find((a) => a.slug === slug);
  let articleContent: string | null = article?.content || null;

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .single();

      if (!error && data) {
        article = {
          id: data.id,
          slug: data.slug,
          title: data.title,
          category: data.category,
          tags: data.tags || article?.tags || [],
          readTime: data.read_time || "1 min read",
          summary: data.summary,
          content: data.content || article?.content,
          coverImage: data.cover_image,
          publishedAt: data.published_at ? data.published_at.split("T")[0] : "2026-12-01"
        };
        articleContent = data.content || article?.content || null;
      }
    }
  } catch (err) {
    console.warn("InsightDetailPage fetch fallback:", err);
  }

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.summary,
    "datePublished": article.publishedAt,
    "author": {
      "@type": "Organization",
      "name": "Ryzeworks Editorial"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Ryzeworks",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ryze-works.vercel.app/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://ryze-works.vercel.app/insights/${slug}`
    }
  };

  const glowMap: Record<string, string> = {
    TECHNOLOGY: "from-cyan-500/20 to-transparent",
    BUSINESS: "from-violet-500/20 to-transparent",
    GROWTH: "from-emerald-500/20 to-transparent",
    BRANDING: "from-pink-500/20 to-transparent",
    ALL: "from-white/10 to-transparent",
  };
  
  const _bgGlow = glowMap[article.category] || "from-white/10 to-transparent";

  return (
    <main className="min-h-[calc(100vh-80px)] bg-transparent text-zinc-100 overflow-x-hidden relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <article className="pt-36 pb-24 max-w-4xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-400 hover:text-white bg-white/[0.04] border border-white/10 hover:border-violet-500/40 transition-all mb-8 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>BACK TO ARTICLES</span>
          </Link>
        </div>

        {/* Article Header & Metadata Bar */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-violet-300 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-md">
              {article.category}
            </span>
            <span className="font-mono text-xs text-zinc-400 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-md flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
            <span className="font-mono text-xs text-zinc-400 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-md flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedAt}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6 mt-4">
            {article.title}
          </h1>
          <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed mb-6">
            {article.summary}
          </p>

          {/* Author Telemetry Card */}
          <div className="inline-flex items-center gap-3 p-2 pr-4 rounded-full bg-white/[0.03] border border-white/10 mb-8">
            <div className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-300 font-bold text-sm shadow-[0_0_10px_rgba(139,92,246,0.2)]">
              RW
            </div>
            <div className="text-left flex flex-col">
              <span className="text-sm font-semibold text-zinc-200 leading-none mb-1.5 mt-1">Ryzeworks Editorial</span>
              <span className="text-xs font-mono text-zinc-500 leading-none">Branding &amp; Strategy</span>
            </div>
          </div>

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/10 text-violet-300">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Prose Reading Container */}
        <div className="max-w-3xl mx-auto bg-[#0B0813]/70 border border-white/10 rounded-3xl p-8 sm:p-10 text-zinc-200 font-sans leading-relaxed text-base sm:text-lg whitespace-pre-line">
          {articleContent || article.summary}
        </div>

        {/* Footer info & Share block */}
        <div className="max-w-3xl mx-auto mt-16 p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-white">Share this insight:</span>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded-md text-xs font-mono text-zinc-400 bg-white/[0.04] border border-white/10 hover:border-violet-500/40 hover:text-white transition-all cursor-pointer">Copy Link</button>
              <button className="px-3 py-1.5 rounded-md text-xs font-mono text-zinc-400 bg-white/[0.04] border border-white/10 hover:border-violet-500/40 hover:text-white transition-all cursor-pointer">Share on X</button>
            </div>
          </div>
          <div className="text-sm text-zinc-500">
            Published in Chennai, India
          </div>
        </div>
      </article>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}
