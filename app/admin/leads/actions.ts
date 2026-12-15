"use server";

import { revalidatePath } from "next/cache";
import { requireStaffSession } from "@/lib/supabase/adminAuth";

export type LeadLifecycleStatus =
  | "new"
  | "reviewing"
  | "contacted"
  | "qualified"
  | "closed";

export type LeadActionResponse = {
  success: boolean;
  error?: string;
  data?: unknown;
};

export async function updateLeadStatus(
  id: string,
  status: LeadLifecycleStatus
): Promise<LeadActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { data, error } = await auth.adminSupabase
      .from("leads")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("updateLeadStatus error:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/admin/leads");
    revalidatePath("/admin");

    return { success: true, data };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update lead status.";
    console.error("updateLeadStatus exception:", err);
    return { success: false, error: msg };
  }
}

export async function deleteLead(id: string): Promise<LeadActionResponse> {
  try {
    const auth = await requireStaffSession();
    if (!auth.ok) {
      return { success: false, error: auth.error };
    }

    const { error } = await auth.adminSupabase.from("leads").delete().eq("id", id);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/admin/leads");
    revalidatePath("/admin");

    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to delete lead.";
    return { success: false, error: msg };
  }
}
