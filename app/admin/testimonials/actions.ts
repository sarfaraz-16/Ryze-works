"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/supabase/adminAuth";

export type TestimonialActionResponse = {
  success: boolean;
  error?: string;
  data?: unknown;
};

export async function updateTestimonialStatus(
  id: string,
  status: "approved" | "rejected" | "pending",
  isFeatured?: boolean
): Promise<TestimonialActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const updatePayload: Record<string, unknown> = {
      status,
      reviewed_at: new Date().toISOString(),
    };

    if (typeof isFeatured === "boolean") {
      updatePayload.is_featured = isFeatured;
    }

    if (status === "approved") {
      updatePayload.is_verified = true;
    }

    const { data, error } = await auth.adminSupabase
      .from("testimonials")
      .update(updatePayload)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Testimonial status update error:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/testimonials");
    revalidatePath("/admin");
    revalidatePath("/admin/testimonials");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update testimonial status.";
    console.error("updateTestimonialStatus exception:", err);
    return { success: false, error: msg };
  }
}

export async function toggleFeaturedTestimonial(
  id: string,
  isFeatured: boolean
): Promise<TestimonialActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { data, error } = await auth.adminSupabase
      .from("testimonials")
      .update({ is_featured: isFeatured })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/testimonials");
    revalidatePath("/admin/testimonials");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to toggle featured status.";
    return { success: false, error: msg };
  }
}

export async function deleteTestimonial(
  id: string
): Promise<TestimonialActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { error } = await auth.adminSupabase
      .from("testimonials")
      .delete()
      .eq("id", id);

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/testimonials");
    revalidatePath("/admin");
    revalidatePath("/admin/testimonials");

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to delete testimonial.";
    return { success: false, error: msg };
  }
}
