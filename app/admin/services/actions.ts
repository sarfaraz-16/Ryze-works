"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/supabase/adminAuth";
import { SERVICES_DATA } from "@/data/siteData";
import { slugify } from "@/lib/utils/readingTime";
import { ServiceGroup } from "@/types";

export type ServiceStatus = "draft" | "published" | "archived";

export interface ServiceInput {
  id?: string;
  slug: string;
  name: string;
  tagline: string;
  group_name: ServiceGroup;
  description: string;
  deliverables: string[];
  icon: string;
  display_order: number;
  status: ServiceStatus;
}

export type ServiceActionResponse = {
  success: boolean;
  error?: string;
  data?: unknown;
};

export async function upsertService(
  input: ServiceInput
): Promise<ServiceActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!input.name || input.name.trim().length < 2) {
      return { success: false, error: "Service name is required." };
    }

    const slug = (input.slug || slugify(input.name)).trim();
    const payload = {
      slug,
      name: input.name.trim(),
      tagline: input.tagline?.trim() || "",
      group_name: input.group_name,
      description: input.description?.trim() || "",
      deliverables: Array.isArray(input.deliverables) ? input.deliverables.filter(Boolean) : [],
      icon: input.icon?.trim() || "Sparkles",
      display_order: Number(input.display_order) || 0,
      status: input.status || "published",
      updated_at: new Date().toISOString(),
    };

    const result = input.id
      ? await auth.adminSupabase
          .from("services")
          .update(payload)
          .eq("id", input.id)
          .select()
          .single()
      : await auth.adminSupabase
          .from("services")
          .upsert(payload, { onConflict: "slug" })
          .select()
          .single();

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${slug}`);
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/services");

    return { success: true, data: result.data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save service.";
    return { success: false, error: msg };
  }
}

export async function deleteService(id: string): Promise<ServiceActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { error } = await auth.adminSupabase.from("services").delete().eq("id", id);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin");
    revalidatePath("/admin/services");

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to delete service.";
    return { success: false, error: msg };
  }
}

export async function syncBaselineServices(): Promise<ServiceActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const rows = SERVICES_DATA.map((s, idx) => ({
      slug: s.slug,
      name: s.name,
      tagline: s.tagline,
      group_name: s.group,
      description: s.description,
      deliverables: s.deliverables || [],
      icon: s.icon || "Sparkles",
      display_order: idx + 1,
      status: "published" as const,
      updated_at: new Date().toISOString(),
    }));

    const { data, error } = await auth.adminSupabase
      .from("services")
      .upsert(rows, { onConflict: "slug" })
      .select();

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/admin");
    revalidatePath("/admin/services");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to sync baseline services.";
    return { success: false, error: msg };
  }
}
