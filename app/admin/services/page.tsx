import React from "react";
import { createAdminClient } from "@/lib/supabase/server";
import { ServicesDeskClient, ServiceRecord } from "./ServicesDeskClient";
import { Layers, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const supabase = createAdminClient();
  let services: ServiceRecord[] = [];

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("display_order", { ascending: true });

      if (!error && data) {
        services = data as ServiceRecord[];
      }
    } catch (err) {
      console.error("Error loading services in admin:", err);
    }
  }

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#B896FF] tracking-widest uppercase mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#B896FF]" />
          AGENCY CAPABILITY CMS // SERVICES
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <Layers className="w-7 h-7 text-[#B896FF]" />
          <span>Services &amp; Capabilities Manager</span>
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-3xl leading-relaxed">
          Create, reorder, publish, or archive Ryzeworks capabilities backed by Supabase and synced to /services.
        </p>
      </div>

      <ServicesDeskClient initialServices={services} />
    </div>
  );
}
