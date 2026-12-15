import React from "react";
import { createAdminClient } from "@/lib/supabase/server";
import { JobApplicationRecord } from "./ApplicationsDeskClient";
import { CareerRoleRecord } from "./CareerRolesPanel";
import { CareersHubClient } from "./CareersHubClient";
import { Briefcase, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminCareersPage() {
  const supabase = createAdminClient();

  let applications: JobApplicationRecord[] = [];
  let roles: CareerRoleRecord[] = [];

  if (supabase) {
    try {
      const [appsRes, rolesRes] = await Promise.all([
        supabase
          .from("job_applications")
          .select("*, career_roles(id, title, department)")
          .order("created_at", { ascending: false }),
        supabase
          .from("career_roles")
          .select("id, slug, title, department, employment_type, location, badge, status")
          .order("created_at", { ascending: true }),
      ]);

      if (!appsRes.error && appsRes.data) {
        applications = appsRes.data as JobApplicationRecord[];
      }
      if (!rolesRes.error && rolesRes.data) {
        roles = rolesRes.data as CareerRoleRecord[];
      }
    } catch (err) {
      console.error("Error loading careers admin data:", err);
    }
  }

  const pendingCount = applications.filter(
    (app) => app.status === "submitted" || app.status === "applied"
  ).length;

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#B896FF] tracking-widest uppercase mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#B896FF]" />
          TALENT ACQUISITION // ROLES &amp; CANDIDATE DOSSIERS
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <Briefcase className="w-7 h-7 text-[#B896FF]" />
          <span>Careers &amp; Applicant Review Desk</span>
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-3xl leading-relaxed">
          Review incoming candidate applications with 300-second signed CV links and manage live open positions published to /careers.
          {pendingCount > 0 && (
            <span className="text-amber-400 font-semibold ml-1">
              Currently {pendingCount} candidate dossier{pendingCount > 1 ? "s" : ""} awaiting review.
            </span>
          )}
        </p>
      </div>

      <CareersHubClient initialApplications={applications} initialRoles={roles} />
    </div>
  );
}
