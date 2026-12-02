import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { supabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { CareerRoleCard, CareerRole } from "./CareerRoleCard";
import { SRS_CAREER_ROLES, CAREERS_APPLICATION_STEPS } from "@/data/siteData";
import { Sparkles, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Careers & Open Positions | Ryzeworks",
  description:
    "Work on meaningful brand and creative challenges in Chennai. Open roles in Sales, Creative, Design, and Content."
};

const FALLBACK_ROLES: CareerRole[] = SRS_CAREER_ROLES.map((r, idx) => ({
  id: `00000000-0000-4000-8000-00000000010${idx + 1}`,
  slug: r.slug,
  title: r.title,
  department: r.department,
  employment_type: r.employment_type,
  location: r.location,
  badge: null,
  status: "published",
  requiredSkills: r.requiredSkills,
  responsibilities: r.responsibilities,
  preferredSkills: r.preferredSkills
}));

export default async function CareersPage() {
  let roles: CareerRole[] = FALLBACK_ROLES;

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabaseAdmin
        .from("career_roles")
        .select("id, slug, title, department, employment_type, location, badge, status, created_at, updated_at")
        .eq("status", "published")
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        roles = data.map((r: any) => {
          const detail = SRS_CAREER_ROLES.find((s) => s.slug === r.slug);
          return {
            ...r,
            requiredSkills: detail?.requiredSkills,
            responsibilities: detail?.responsibilities,
            preferredSkills: detail?.preferredSkills
          } as CareerRole;
        });
      }
    } catch (err) {
      console.error("Error fetching career roles:", err);
    }
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-transparent text-zinc-100 overflow-x-hidden relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <section className="pt-36 pb-20 max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            CAREERS AT RYZEWORKS
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">
            Create with purpose. Grow through craft.
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Work on meaningful brand and creative challenges, collaborate across disciplines and take ownership of work from idea to execution. We value curiosity, accountability, craft and learning.
          </p>
        </div>

        {/* Roles List */}
        <div className="space-y-4 mb-20">
          {roles.map((role) => (
            <CareerRoleCard key={role.id} role={role} />
          ))}
        </div>

        {/* Application Process */}
        <div className="pt-16 border-t border-white/[0.08]">
          <div className="mb-8">
            <span className="font-mono text-[11px] font-medium tracking-widest text-[#B896FF] uppercase">
              HOW WE HIRE
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2 tracking-[-0.01em]">
              Application Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAREERS_APPLICATION_STEPS.map((step, idx) => (
              <div
                key={step}
                className="bg-[#0B0813]/70 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-[#B896FF]">
                    STAGE 0{idx + 1}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-violet-400" />
                </div>
                <p className="text-sm font-semibold text-white leading-relaxed capitalize">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}
