import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { ARTICLES_DATA } from "@/data/siteData";
import { createClient } from "@/lib/supabase/server";
import { InsightsClient } from "./InsightsClient";
import { Sparkles } from "lucide-react";
import { Article } from "@/types";

export const revalidate = 3600;

export const metadata = {
  title: "Insights & Perspectives | Ryzeworks",
  description: "Ideas and perspectives on branding, business growth, creative & design, digital marketing, and content strategy."
};

export default async function InsightsPage() {
  let articles: Article[] = ARTICLES_DATA;

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("articles")
        .select(`
          id,
          slug,
          title,
          category,
          tags,
          read_time,
          summary,
          content,
          cover_image,
          published_at
        `)
        .eq("status", "published")
        .order("published_at", { ascending: false });

      if (!error && data && data.length > 0) {
        articles = data.map((a: any) => ({
          id: a.id,
          slug: a.slug,
          title: a.title,
          category: a.category,
          tags: a.tags || [],
          readTime: a.read_time || "1 min read",
          summary: a.summary,
          content: a.content,
          coverImage: a.cover_image,
          publishedAt: a.published_at || new Date().toISOString()
        }));
      }
    }
  } catch (err) {
    console.warn("Supabase insights fetch fallback:", err);
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-transparent text-zinc-100 overflow-x-hidden relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <section className="pt-36 pb-24 max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            EDITORIAL &amp; PERSPECTIVES
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-[-0.01em] [word-spacing:0.1em] text-white mb-6">
            Perspectives on branding, strategy and business growth.
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-2xl">
            Practical frameworks and insights on brand positioning, content strategy, creative design, and digital marketing.
          </p>
        </div>

        {/* Client Interactive Filter & Grid */}
        <InsightsClient initialArticles={articles} />
      </section>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}
