import React from "react";
import { createAdminClient } from "@/lib/supabase/server";
import { ProjectsDeskClient, ProjectAdminRecord, SimpleServiceOption } from "./ProjectsDeskClient";
import { FolderKanban, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const supabase = createAdminClient();
  let projects: ProjectAdminRecord[] = [];
  let serviceOptions: SimpleServiceOption[] = [];

  if (supabase) {
    try {
      const [projRes, svcRes, joinRes] = await Promise.all([
        supabase.from("projects").select("*").order("created_at", { ascending: true }),
        supabase.from("services").select("id, name").order("display_order", { ascending: true }),
        supabase.from("project_services").select("project_id, service_id"),
      ]);

      if (!svcRes.error && svcRes.data) {
        serviceOptions = svcRes.data as SimpleServiceOption[];
      }

      const joinMap = new Map<string, string[]>();
      if (!joinRes.error && joinRes.data) {
        for (const row of joinRes.data as Array<{ project_id: string; service_id: string }>) {
          const list = joinMap.get(row.project_id) || [];
          list.push(row.service_id);
          joinMap.set(row.project_id, list);
        }
      }

      if (!projRes.error && projRes.data) {
        projects = (projRes.data as Array<Omit<ProjectAdminRecord, "serviceIds">>).map((p) => ({
          ...p,
          serviceIds: joinMap.get(p.id) || [],
        }));
      }
    } catch (err) {
      console.error("Error loading projects in admin:", err);
    }
  }

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#B896FF] tracking-widest uppercase mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#B896FF]" />
          WORK SHOWCASE CMS // PROJECTS &amp; SERVICE GRAPH
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <FolderKanban className="w-7 h-7 text-[#B896FF]" />
          <span>Projects &amp; Work Manager</span>
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-3xl leading-relaxed">
          Manage portfolio entries, featured flags, deliverables, and relational service links across /work and /projects.
        </p>
      </div>

      <ProjectsDeskClient initialProjects={projects} serviceOptions={serviceOptions} />
    </div>
  );
}
