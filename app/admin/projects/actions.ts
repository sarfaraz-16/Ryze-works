"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/supabase/adminAuth";
import { FEATURED_PROJECTS } from "@/data/siteData";
import { slugify } from "@/lib/utils/readingTime";

export type ProjectStatus = "draft" | "published" | "archived";

export interface ProjectInput {
  id?: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  industry: string;
  description: string;
  hero_image: string;
  tags: string[];
  is_featured: boolean;
  is_verified: boolean;
  status: ProjectStatus;
  serviceIds?: string[];
}

export type ProjectActionResponse = {
  success: boolean;
  error?: string;
  data?: unknown;
};

export async function upsertProject(
  input: ProjectInput
): Promise<ProjectActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!input.title || input.title.trim().length < 2) {
      return { success: false, error: "Project title is required." };
    }

    const slug = (input.slug || slugify(input.title)).trim();
    const payload = {
      slug,
      title: input.title.trim(),
      client: input.client.trim() || input.title.trim(),
      category: input.category.trim() || "Brand Strategy & Production",
      industry: input.industry.trim() || "General",
      description: input.description.trim() || "",
      hero_image: input.hero_image.trim() || "/images/projects/narchuvai-foods.jpg",
      tags: Array.isArray(input.tags) ? input.tags.filter(Boolean) : [],
      is_featured: Boolean(input.is_featured),
      is_verified: Boolean(input.is_verified),
      status: input.status || "published",
      updated_at: new Date().toISOString(),
    };

    const result = input.id
      ? await auth.adminSupabase
          .from("projects")
          .update(payload)
          .eq("id", input.id)
          .select()
          .single()
      : await auth.adminSupabase
          .from("projects")
          .upsert(payload, { onConflict: "slug" })
          .select()
          .single();

    if (result.error || !result.data) {
      return { success: false, error: result.error?.message || "Failed to save project." };
    }

    const projectId = (result.data as { id: string }).id;

    // Sync M2M project_services links cleanly when provided
    if (Array.isArray(input.serviceIds)) {
      await auth.adminSupabase
        .from("project_services")
        .delete()
        .eq("project_id", projectId);

      if (input.serviceIds.length > 0) {
        const joinRows = input.serviceIds.map((serviceId) => ({
          project_id: projectId,
          service_id: serviceId,
        }));
        const { error: joinErr } = await auth.adminSupabase
          .from("project_services")
          .insert(joinRows);
        if (joinErr) {
          return { success: false, error: joinErr.message };
        }
      }
    }

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath(`/work/${slug}`);
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    revalidatePath("/services");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");

    return {
      success: true,
      data: {
        ...(result.data as Record<string, unknown>),
        serviceIds: input.serviceIds || [],
      },
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save project.";
    return { success: false, error: msg };
  }
}

export async function deleteProject(id: string): Promise<ProjectActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { error } = await auth.adminSupabase.from("projects").delete().eq("id", id);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath("/projects");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to delete project.";
    return { success: false, error: msg };
  }
}

export async function syncBaselineProjects(): Promise<ProjectActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const rows = FEATURED_PROJECTS.map((p) => ({
      slug: p.slug,
      title: p.title,
      client: p.client,
      category: p.category,
      industry: p.industry,
      description: p.description,
      hero_image: p.heroImage,
      gallery: p.gallery || [],
      tags: p.tags || [],
      is_featured: Boolean(p.isFeatured),
      is_verified: true,
      status: "published" as const,
      updated_at: new Date().toISOString(),
    }));

    const { data, error } = await auth.adminSupabase
      .from("projects")
      .upsert(rows, { onConflict: "slug" })
      .select();

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath("/projects");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to sync baseline projects.";
    return { success: false, error: msg };
  }
}
