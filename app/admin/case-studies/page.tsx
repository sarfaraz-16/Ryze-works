import React from "react";
import { createAdminClient } from "@/lib/supabase/server";
import { CaseStudiesDeskClient, CaseStudyAdminRecord, ProjectOption } from "./CaseStudiesDeskClient";
import { BookOpenCheck, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminCaseStudiesPage() {
  const supabase = createAdminClient();
  let caseStudies: CaseStudyAdminRecord[] = [];
  let projectOptions: ProjectOption[] = [];

  if (supabase) {
    try {
      const [csRes, projRes] = await Promise.all([
        supabase.from("case_studies").select("*").order("created_at", { ascending: true }),
        supabase.from("projects").select("id, title").order("created_at", { ascending: true }),
      ]);

      if (!csRes.error && csRes.data) {
        caseStudies = csRes.data as CaseStudyAdminRecord[];
      }
      if (!projRes.error && projRes.data) {
        projectOptions = projRes.data as ProjectOption[];
      }
    } catch (err) {
      console.error("Error loading case studies in admin:", err);
    }
  }

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#B896FF] tracking-widest uppercase mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#B896FF]" />
          VERIFIED OUTCOMES CMS // CASE STUDIES
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <BookOpenCheck className="w-7 h-7 text-[#B896FF]" />
          <span>Case Studies &amp; Narratives Manager</span>
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-3xl leading-relaxed">
          Author challenge/strategy/execution/results narratives linked to portfolio projects with Client Verification Gate enforcement.
        </p>
      </div>

      <CaseStudiesDeskClient
        initialCaseStudies={caseStudies}
        projectOptions={projectOptions}
      />
    </div>
  );
}
