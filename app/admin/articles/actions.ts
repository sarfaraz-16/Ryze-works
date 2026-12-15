"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/supabase/adminAuth";
import { ARTICLES_DATA } from "@/data/siteData";
import { calculateReadingTime, slugify } from "@/lib/utils/readingTime";

export interface ArticleInput {
  id?: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  cover_image: string;
  summary: string;
  content: string;
  read_time?: string;
  seo_title?: string;
  seo_description?: string;
}

export type ArticleActionResponse = {
  success: boolean;
  error?: string;
  article?: unknown;
  articles?: unknown;
};

export type SeoAssistResponse = {
  success: boolean;
  error?: string;
  summary?: string;
  seo_title?: string;
  seo_description?: string;
  tags?: string[];
};

/**
 * Save Article as Draft (permitted even if SEO fields are incomplete)
 */
export async function saveArticleDraft(
  input: ArticleInput
): Promise<ArticleActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!input.title || input.title.trim().length === 0) {
      return { success: false, error: "Article title is required." };
    }

    const slug = input.slug?.trim() || slugify(input.title);
    const readTime = input.read_time || calculateReadingTime(input.content || input.summary || "");

    const payload: Record<string, unknown> = {
      title: input.title.trim(),
      slug,
      category: input.category || "TECHNOLOGY",
      tags: Array.isArray(input.tags) ? input.tags : [],
      cover_image: input.cover_image?.trim() || "/images/insights/branding.jpg",
      summary: input.summary?.trim() || "",
      content: input.content || "",
      read_time: readTime,
      seo_title: input.seo_title?.trim() || null,
      seo_description: input.seo_description?.trim() || null,
      status: "draft",
      updated_at: new Date().toISOString(),
    };

    const result = input.id
      ? await auth.adminSupabase
          .from("articles")
          .update(payload)
          .eq("id", input.id)
          .select()
          .single()
      : await auth.adminSupabase
          .from("articles")
          .upsert(payload, { onConflict: "slug" })
          .select()
          .single();

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    revalidatePath("/admin/articles");
    revalidatePath("/admin");

    return { success: true, article: result.data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save draft.";
    console.error("saveArticleDraft exception:", err);
    return { success: false, error: msg };
  }
}

/**
 * Publish Article with Pre-Publish SEO Validation Gate
 */
export async function publishArticle(
  input: ArticleInput
): Promise<ArticleActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!input.title || input.title.trim().length === 0) {
      return { success: false, error: "Article title is required before publishing." };
    }

    const seoTitle = input.seo_title?.trim() || "";
    const seoDescription = input.seo_description?.trim() || "";

    if (!seoTitle || seoTitle.length < 5) {
      return {
        success: false,
        error:
          "Pre-Publish SEO Gate Rejected: Missing SEO Title. A dedicated SEO title (minimum 5 characters) is required for search engine discoverability.",
      };
    }

    if (!seoDescription || seoDescription.length < 50) {
      return {
        success: false,
        error: `Pre-Publish SEO Gate Rejected: SEO Description too short (${seoDescription.length}/50 chars minimum). Provide at least 50 characters for indexation.`,
      };
    }

    const slug = input.slug?.trim() || slugify(input.title);
    const readTime = input.read_time || calculateReadingTime(input.content || input.summary || "");

    const payload: Record<string, unknown> = {
      title: input.title.trim(),
      slug,
      category: input.category || "TECHNOLOGY",
      tags: Array.isArray(input.tags) ? input.tags : [],
      cover_image: input.cover_image?.trim() || "/images/insights/branding.jpg",
      summary: input.summary?.trim() || "",
      content: input.content || "",
      read_time: readTime,
      seo_title: seoTitle,
      seo_description: seoDescription,
      status: "published",
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const result = input.id
      ? await auth.adminSupabase
          .from("articles")
          .update(payload)
          .eq("id", input.id)
          .select()
          .single()
      : await auth.adminSupabase
          .from("articles")
          .upsert(payload, { onConflict: "slug" })
          .select()
          .single();

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    revalidatePath("/insights");
    revalidatePath(`/insights/${slug}`);
    revalidatePath("/admin/articles");
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");
    revalidatePath("/");

    return { success: true, article: result.data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to publish article.";
    console.error("publishArticle exception:", err);
    return { success: false, error: msg };
  }
}

/**
 * Delete Article
 */
export async function deleteArticle(id: string): Promise<ArticleActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { error } = await auth.adminSupabase.from("articles").delete().eq("id", id);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/insights");
    revalidatePath("/admin/articles");
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to delete article.";
    return { success: false, error: msg };
  }
}

/**
 * AI Content & SEO Assistant (generates draft summary, meta title, meta description & tags)
 */
export async function generateArticleSeoAssist(
  title: string,
  category: string,
  content: string
): Promise<SeoAssistResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!title || title.trim().length < 3) {
      return { success: false, error: "Provide an article headline first to generate SEO metadata." };
    }

    const cleanTitle = title.trim();
    const cleanBody = content.replace(/[#*_`>\-\n]+/g, " ").replace(/\s+/g, " ").trim();
    const geminiKey = process.env.GEMINI_API_KEY;
    const geminiModel = process.env.GEMINI_MODEL || "gemini-3.6-flash";

    if (geminiKey && cleanBody.length > 30) {
      try {
        const prompt = `
You are an editorial SEO assistant for Ryzeworks (a creative branding, storytelling, and marketing agency).
Given the article below, return ONLY valid JSON matching:
{
  "summary": "2 concise sentences summarizing the insight for card previews",
  "seo_title": "Compelling 45-60 char title tag ending with | Ryzeworks",
  "seo_description": "Actionable 120-155 char meta description for search indexation",
  "tags": ["Tag1", "Tag2", "Tag3"]
}
Title: ${cleanTitle}
Category: ${category}
Body excerpt: ${cleanBody.slice(0, 1800)}
`.trim();

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.25, responseMimeType: "application/json" },
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.seo_title && parsed.seo_description) {
              return {
                success: true,
                summary: parsed.summary || cleanBody.slice(0, 180),
                seo_title: parsed.seo_title,
                seo_description: parsed.seo_description,
                tags: Array.isArray(parsed.tags) ? parsed.tags : [category],
              };
            }
          }
        }
      } catch (aiErr) {
        console.warn("Article SEO assist Gemini fallback:", aiErr);
      }
    }

    // Deterministic clean fallback when GEMINI_API_KEY is absent or draft body is short
    const excerpt = cleanBody.slice(0, 145).trim();
    const fallbackSummary =
      excerpt.length > 40
        ? `${excerpt}${cleanBody.length > 145 ? "..." : ""}`
        : `Explore Ryzeworks frameworks on ${cleanTitle.toLowerCase()} across ${category.toLowerCase()} strategy, brand storytelling, and measurable execution.`;

    return {
      success: true,
      summary: fallbackSummary,
      seo_title: `${cleanTitle.slice(0, 50)} | Ryzeworks`,
      seo_description: `Practical perspectives from Ryzeworks on ${cleanTitle.slice(0, 80)} — frameworks for brand clarity, creative quality, and sustained business growth.`,
      tags: [category, "Brand Strategy", "Growth"],
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to generate SEO suggestions.";
    return { success: false, error: msg };
  }
}

/**
 * Idempotently sync baseline articles from siteData.ts into articles
 */
export async function syncBaselineArticles(): Promise<ArticleActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const rows = ARTICLES_DATA.map((a) => ({
      slug: a.slug,
      title: a.title,
      category: a.category,
      tags: a.tags || [],
      cover_image: a.coverImage,
      summary: a.summary,
      content: a.content || a.summary,
      read_time: a.readTime,
      seo_title: `${a.title.slice(0, 52)} | Ryzeworks`,
      seo_description: a.summary.length >= 50 ? a.summary : `${a.summary} Read full strategic insights and creative frameworks at Ryzeworks.`,
      status: "published" as const,
      published_at: a.publishedAt,
      updated_at: new Date().toISOString(),
    }));

    const { data, error } = await auth.adminSupabase
      .from("articles")
      .upsert(rows, { onConflict: "slug" })
      .select();

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/insights");
    revalidatePath("/admin/articles");
    revalidatePath("/admin");

    return { success: true, articles: data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to sync baseline articles.";
    return { success: false, error: msg };
  }
}
