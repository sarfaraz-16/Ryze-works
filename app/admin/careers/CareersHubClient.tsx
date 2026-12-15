"use client";

import React, { useState } from "react";
import { ApplicationsDeskClient, JobApplicationRecord } from "./ApplicationsDeskClient";
import { CareerRolesPanel, CareerRoleRecord } from "./CareerRolesPanel";
import { Users, Briefcase } from "lucide-react";

interface Props {
  initialApplications: JobApplicationRecord[];
  initialRoles: CareerRoleRecord[];
}

export function CareersHubClient({ initialApplications, initialRoles }: Props) {
  const [tab, setTab] = useState<"applications" | "roles">("applications");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <button
          type="button"
          onClick={() => setTab("applications")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
            tab === "applications"
              ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] border border-violet-400/30"
              : "bg-[#0E0A24]/60 text-neutral-400 hover:text-white border border-white/10"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Applicant Dossiers ({initialApplications.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab("roles")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
            tab === "roles"
              ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] border border-violet-400/30"
              : "bg-[#0E0A24]/60 text-neutral-400 hover:text-white border border-white/10"
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Open Career Roles ({initialRoles.length})</span>
        </button>
      </div>

      {tab === "applications" ? (
        <ApplicationsDeskClient initialApplications={initialApplications} />
      ) : (
        <CareerRolesPanel initialRoles={initialRoles} />
      )}
    </div>
  );
}
