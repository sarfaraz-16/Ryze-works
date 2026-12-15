"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/supabase/adminAuth";
import { SRS_CAREER_ROLES } from "@/data/siteData";
import { slugify } from "@/lib/utils/readingTime";

export type ApplicationLifecycleStatus =
  | "submitted"
  | "reviewing"
  | "rejected"
  | "hired";

export type CareerRoleStatus = "draft" | "published" | "archived";

export interface CareerRoleInput {
  id?: string;
  slug: string;
  title: string;
  department: string;
  employment_type: string;
  location: string;
  badge?: string | null;
  status: CareerRoleStatus;
}

export type ApplicationActionResponse = {
  success: boolean;
  error?: string;
  data?: unknown;
  signedUrl?: string;
};

/**
 * Generate a secure, time-limited signed URL for private resumes (300s expiry)
 */
export async function getSignedResumeUrl(
  resumePath: string
): Promise<ApplicationActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!resumePath) {
      return { success: false, error: "No resume file attached to this application." };
    }

    const { data, error } = await auth.adminSupabase.storage
      .from("resumes")
      .createSignedUrl(resumePath, 300);

    if (error || !data?.signedUrl) {
      console.error("Supabase createSignedUrl error:", error);
      return {
        success: false,
        error: error?.message || "Failed to generate signed download URL.",
      };
    }

    return {
      success: true,
      signedUrl: data.signedUrl,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to retrieve secure resume.";
    console.error("getSignedResumeUrl exception:", err);
    return { success: false, error: msg };
  }
}

/**
 * Update candidate application status
 */
export async function updateApplicationStatus(
  id: string,
  status: ApplicationLifecycleStatus
): Promise<ApplicationActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { data, error } = await auth.adminSupabase
      .from("job_applications")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/admin/careers");
    revalidatePath("/admin");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update application status.";
    return { success: false, error: msg };
  }
}

/**
 * Create or update a career opening in career_roles
 */
export async function upsertCareerRole(
  input: CareerRoleInput
): Promise<ApplicationActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    if (!input.title || input.title.trim().length < 2) {
      return { success: false, error: "Role title is required." };
    }

    const slug = (input.slug || slugify(input.title)).trim();
    const payload = {
      slug,
      title: input.title.trim(),
      department: input.department.trim() || "Creative",
      employment_type: input.employment_type.trim() || "Full-time",
      location: input.location.trim() || "Chennai",
      badge: input.badge?.trim() || null,
      status: input.status || "published",
      updated_at: new Date().toISOString(),
    };

    const result = input.id
      ? await auth.adminSupabase
          .from("career_roles")
          .update(payload)
          .eq("id", input.id)
          .select()
          .single()
      : await auth.adminSupabase
          .from("career_roles")
          .upsert(payload, { onConflict: "slug" })
          .select()
          .single();

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    revalidatePath("/careers");
    revalidatePath("/admin/careers");
    revalidatePath("/admin");

    return { success: true, data: result.data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save career role.";
    return { success: false, error: msg };
  }
}

/**
 * Delete a career opening
 */
export async function deleteCareerRole(id: string): Promise<ApplicationActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { error } = await auth.adminSupabase.from("career_roles").delete().eq("id", id);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/careers");
    revalidatePath("/admin/careers");
    revalidatePath("/admin");

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to delete career role.";
    return { success: false, error: msg };
  }
}

/**
 * Idempotently sync baseline roles from siteData.ts into career_roles
 */
export async function syncBaselineCareerRoles(): Promise<ApplicationActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const rows = SRS_CAREER_ROLES.map((r) => ({
      slug: r.slug,
      title: r.title,
      department: r.department,
      employment_type: r.employment_type,
      location: r.location,
      badge: null,
      status: "published" as const,
      updated_at: new Date().toISOString(),
    }));

    const { data, error } = await auth.adminSupabase
      .from("career_roles")
      .upsert(rows, { onConflict: "slug" })
      .select();

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/careers");
    revalidatePath("/admin/careers");
    revalidatePath("/admin");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to sync baseline career roles.";
    return { success: false, error: msg };
  }
}
