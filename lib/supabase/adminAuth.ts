import { createClient, createAdminClient } from "@/lib/supabase/server";

export type StaffAuthResult =
  | {
      ok: true;
      userId: string;
      role: string;
      adminSupabase: NonNullable<ReturnType<typeof createAdminClient>>;
    }
  | {
      ok: false;
      error: string;
    };

/**
 * Verifies an active authenticated session and staff role ('editor' | 'admin')
 * inside the profiles table before allowing any admin mutation.
 */
export async function requireStaffSession(): Promise<StaffAuthResult> {
  const supabase = await createClient();
  if (!supabase) {
    return { ok: false, error: "Server authentication client unavailable." };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { ok: false, error: "Unauthorized: Active staff session required." };
  }

  const adminSupabase = createAdminClient();
  if (!adminSupabase) {
    return { ok: false, error: "Database admin client unavailable." };
  }

  const { data: profile } = await adminSupabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !["editor", "admin"].includes(profile.role)) {
    return { ok: false, error: "Forbidden: Administrative credentials required." };
  }

  return {
    ok: true,
    userId: user.id,
    role: profile.role,
    adminSupabase,
  };
}
