"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/supabase/adminAuth";
import { CASE_STUDIES } from "@/data/siteData";
import { slugify } from "@/lib/utils/readingTime";

export type CaseStudyStatus = "draft" | "published" | "archived";

export interface CaseStudyInput {
  id?: string;
  slug: string;
  project_id?: string | null;
  client: string;
  title: string;
  headline: string;
  challenge: string;
  strategy: string;
  execution: string;
  results: string;
  accent_color?: string;
  hero_image?: string;
  tag?: string;
  status: CaseStudyStatus;
  clientVerifiedConfirmed?: boolean;
}

export type CaseStudyActionResponse = {
  success: boolean;
  error?: string;
  data?: unknown;
};

export async function upsertCaseStudy(
  input: CaseStudyInput
): Promise<CaseStudyActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!input.title || input.title.trim().length < 2) {
      return { success: false, error: "Case study title is required." };
    }

    // Client Verification Gate when publishing
    if (input.status === "published") {
      if (!input.clientVerifiedConfirmed) {
        return {
          success: false,
          error:
            "Client Verification Gate Rejected: Confirm verified client approval before publishing a live case study.",
        };
      }
      if (
        !input.challenge?.trim() ||
        !input.strategy?.trim() ||
        !input.execution?.trim() ||
        !input.results?.trim()
      ) {
        return {
          success: false,
          error:
            "Client Verification Gate Rejected: Challenge, Strategy, Execution, and Results fields are all required before publishing.",
        };
      }
    }

    const slug = (input.slug || slugify(input.title)).trim();
    const payload = {
      slug,
      project_id: input.project_id || null,
      client: input.client.trim() || "Client Partner",
      title: input.title.trim(),
      headline: input.headline.trim() || input.title.trim(),
      challenge: input.challenge.trim() || "",
      strategy: input.strategy.trim() || "",
      execution: input.execution.trim() || "",
      results: input.results.trim() || "",
      accent_color:
        input.accent_color?.trim() ||
        "from-purple-950/40 via-indigo-950/20 to-slate-950/60",
      hero_image: input.hero_image?.trim() || "/images/case-studies/narchuvai.jpg",
      tag: input.tag?.trim() || "Brand Strategy",
      status: input.status || "draft",
      updated_at: new Date().toISOString(),
    };

    const result = input.id
      ? await auth.adminSupabase
          .from("case_studies")
          .update(payload)
          .eq("id", input.id)
          .select()
          .single()
      : await auth.adminSupabase
          .from("case_studies")
          .upsert(payload, { onConflict: "slug" })
          .select()
          .single();

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath(`/case-studies/${slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/case-studies");

    return { success: true, data: result.data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save case study.";
    return { success: false, error: msg };
  }
}

export async function deleteCaseStudy(id: string): Promise<CaseStudyActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { error } = await auth.adminSupabase.from("case_studies").delete().eq("id", id);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/case-studies");

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to delete case study.";
    return { success: false, error: msg };
  }
}

export async function syncBaselineCaseStudies(): Promise<CaseStudyActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const rows = CASE_STUDIES.map((cs) => ({
      slug: cs.slug,
      client: cs.client,
      title: cs.title,
      headline: cs.headline,
      challenge: cs.challenge,
      strategy: cs.strategy,
      execution: cs.execution,
      results: cs.results,
      accent_color: cs.accentColor,
      hero_image: cs.image,
      tag: cs.tag,
      status: "published" as const,
      updated_at: new Date().toISOString(),
    }));

    const { data, error } = await auth.adminSupabase
      .from("case_studies")
      .upsert(rows, { onConflict: "slug" })
      .select();

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/case-studies");
    revalidatePath("/admin");
    revalidatePath("/admin/case-studies");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to sync baseline case studies.";
    return { success: false, error: msg };
  }
}
