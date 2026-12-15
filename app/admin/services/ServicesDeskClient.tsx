"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  upsertService,
  deleteService,
  syncBaselineServices,
  ServiceInput,
  ServiceStatus,
} from "./actions";
import { ServiceGroup } from "@/types";
import { slugify } from "@/lib/utils/readingTime";
import {
  PlusCircle,
  Edit,
  Trash2,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";

export interface ServiceRecord {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  group_name: ServiceGroup;
  description: string;
  deliverables: string[];
  icon: string | null;
  display_order: number | null;
  status: ServiceStatus | string;
}

const SERVICE_GROUPS: ServiceGroup[] = [
  "Strategy",
  "Brand + Creative",
  "Technology",
  "Marketing",
  "Experiences",
];

export function ServicesDeskClient({ initialServices }: { initialServices: ServiceRecord[] }) {
  const router = useRouter();
  const [services, setServices] = useState<ServiceRecord[]>(initialServices);
  const [editing, setEditing] = useState<ServiceInput | null>(null);
  const [deliverablesText, setDeliverablesText] = useState("");
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const notify = (type: "success" | "error", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 5000);
  };

  const openNew = () => {
    setEditing({
      name: "",
      slug: "",
      tagline: "",
      group_name: "Strategy",
      description: "",
      deliverables: [],
      icon: "Sparkles",
      display_order: services.length + 1,
      status: "published",
    });
    setDeliverablesText("");
  };

  const openEdit = (svc: ServiceRecord) => {
    setEditing({
      id: svc.id,
      name: svc.name,
      slug: svc.slug,
      tagline: svc.tagline || "",
      group_name: svc.group_name,
      description: svc.description,
      deliverables: svc.deliverables || [],
      icon: svc.icon || "Sparkles",
      display_order: svc.display_order || 1,
      status: (svc.status as ServiceStatus) || "published",
    });
    setDeliverablesText((svc.deliverables || []).join("\n"));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const deliverables = deliverablesText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);

    startTransition(async () => {
      const res = await upsertService({ ...editing, deliverables });
      if (!res.success || !res.data) {
        notify("error", res.error || "Failed to save service.");
        return;
      }
      const saved = res.data as ServiceRecord;
      setServices((prev) => {
        const exists = prev.some((s) => s.id === saved.id);
        const next = exists ? prev.map((s) => (s.id === saved.id ? saved : s)) : [...prev, saved];
        return next.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
      });
      setEditing(null);
      notify("success", `Service "${saved.name}" saved and public caches revalidated.`);
      router.refresh();
    });
  };

  const handleDelete = (svc: ServiceRecord) => {
    if (!window.confirm(`Permanently delete service "${svc.name}"?`)) return;
    startTransition(async () => {
      const res = await deleteService(svc.id);
      if (!res.success) {
        notify("error", res.error || "Failed to delete service.");
        return;
      }
      setServices((prev) => prev.filter((s) => s.id !== svc.id));
      notify("success", `Service "${svc.name}" deleted.`);
      router.refresh();
    });
  };

  const handleSync = () => {
    startTransition(async () => {
      const res = await syncBaselineServices();
      if (!res.success) {
        notify("error", res.error || "Failed to sync baseline services.");
        return;
      }
      if (Array.isArray(res.data)) {
        setServices(
          (res.data as ServiceRecord[]).sort(
            (a, b) => (a.display_order || 0) - (b.display_order || 0)
          )
        );
      }
      notify("success", "10 baseline services synced from siteData.ts.");
      router.refresh();
    });
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div
          className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${
            toast.type === "success"
              ? "bg-emerald-950/40 border border-emerald-500/30 text-emerald-200"
              : "bg-red-950/40 border border-red-500/30 text-red-200"
          }`}
        >
          {toast.type === "success" ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-red-400" />}
          <span>{toast.msg}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-mono text-zinc-400">{services.length} SERVICE PRACTICES</span>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSync}
            disabled={isPending}
            className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Baseline Data</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-[0_0_20px_rgba(124,58,237,0.3)] cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add Service</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0E0A24]/60 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.02] text-neutral-400 font-mono uppercase text-[10px] border-b border-white/[0.06]">
              <tr>
                <th className="py-3.5 px-6">#</th>
                <th className="py-3.5 px-6">Service Name &amp; Slug</th>
                <th className="py-3.5 px-6">Practice Group</th>
                <th className="py-3.5 px-6">Deliverables</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {services.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-500">
                    No database services found. Click &quot;Sync Baseline Data&quot; to import the 10 core capabilities.
                  </td>
                </tr>
              ) : (
                services.map((svc, idx) => (
                  <tr key={svc.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6 font-mono text-zinc-400">{svc.display_order ?? idx + 1}</td>
                    <td className="py-4 px-6">
                      <div className="font-semibold text-white">{svc.name}</div>
                      <div className="text-[11px] font-mono text-zinc-500">/services/{svc.slug}</div>
                    </td>
                    <td className="py-4 px-6 font-mono text-[#B896FF]">{svc.group_name}</td>
                    <td className="py-4 px-6 font-mono text-zinc-400">{svc.deliverables?.length || 0} items</td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold border ${
                          svc.status === "published"
                            ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                            : "bg-amber-500/15 border-amber-500/30 text-amber-300"
                        }`}
                      >
                        {svc.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap space-x-3">
                      <button
                        type="button"
                        onClick={() => openEdit(svc)}
                        className="inline-flex items-center gap-1 text-[#B896FF] hover:text-white cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      {svc.status === "published" && (
                        <Link
                          href={`/services/${svc.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(svc)}
                        disabled={isPending}
                        className="inline-flex items-center text-red-400/80 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-[#0B071E] border border-violet-500/25 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 text-zinc-100"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <h3 className="text-lg font-bold text-white">
                {editing.id ? "Edit Service" : "Create Service"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Service Name *</label>
                <input
                  type="text"
                  required
                  value={editing.name}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      name: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Slug *</label>
                <input
                  type="text"
                  required
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs font-mono text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Tagline</label>
              <input
                type="text"
                value={editing.tagline}
                onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Group</label>
                <select
                  value={editing.group_name}
                  onChange={(e) => setEditing({ ...editing, group_name: e.target.value as ServiceGroup })}
                  className="w-full px-3 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                >
                  {SERVICE_GROUPS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Order</label>
                <input
                  type="number"
                  value={editing.display_order}
                  onChange={(e) => setEditing({ ...editing, display_order: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Status</label>
                <select
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as ServiceStatus })}
                  className="w-full px-3 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                >
                  <option value="published">published</option>
                  <option value="draft">draft</option>
                  <option value="archived">archived</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Description *</label>
              <textarea
                rows={3}
                required
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">
                Deliverables (one per line or comma-separated)
              </label>
              <textarea
                rows={3}
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs font-mono text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.06]">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl bg-white/[0.05] text-xs text-zinc-300 cursor-pointer">
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Save Service</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
