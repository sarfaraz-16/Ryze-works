"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  upsertProject,
  deleteProject,
  syncBaselineProjects,
  ProjectInput,
  ProjectStatus,
} from "./actions";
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
  Star,
} from "lucide-react";

export interface ProjectAdminRecord {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  industry: string;
  description: string;
  hero_image: string;
  tags: string[];
  is_featured: boolean;
  is_verified: boolean;
  status: ProjectStatus | string;
  serviceIds: string[];
}

export interface SimpleServiceOption {
  id: string;
  name: string;
}

interface Props {
  initialProjects: ProjectAdminRecord[];
  serviceOptions: SimpleServiceOption[];
}

export function ProjectsDeskClient({ initialProjects, serviceOptions }: Props) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectAdminRecord[]>(initialProjects);
  const [editing, setEditing] = useState<ProjectInput | null>(null);
  const [tagsText, setTagsText] = useState("");
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const notify = (type: "success" | "error", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 5000);
  };

  const openNew = () => {
    setEditing({
      title: "",
      slug: "",
      client: "",
      category: "",
      industry: "",
      description: "",
      hero_image: "/images/projects/narchuvai-foods.jpg",
      tags: [],
      is_featured: true,
      is_verified: true,
      status: "published",
      serviceIds: [],
    });
    setTagsText("");
  };

  const openEdit = (p: ProjectAdminRecord) => {
    setEditing({
      id: p.id,
      title: p.title,
      slug: p.slug,
      client: p.client,
      category: p.category,
      industry: p.industry,
      description: p.description,
      hero_image: p.hero_image,
      tags: p.tags || [],
      is_featured: Boolean(p.is_featured),
      is_verified: Boolean(p.is_verified),
      status: (p.status as ProjectStatus) || "published",
      serviceIds: p.serviceIds || [],
    });
    setTagsText((p.tags || []).join(", "));
  };

  const toggleServiceId = (svcId: string) => {
    if (!editing) return;
    const current = editing.serviceIds || [];
    const next = current.includes(svcId)
      ? current.filter((id) => id !== svcId)
      : [...current, svcId];
    setEditing({ ...editing, serviceIds: next });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const tags = tagsText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);

    startTransition(async () => {
      const res = await upsertProject({ ...editing, tags });
      if (!res.success || !res.data) {
        notify("error", res.error || "Failed to save project.");
        return;
      }
      const saved = res.data as ProjectAdminRecord;
      setProjects((prev) => {
        const exists = prev.some((p) => p.id === saved.id);
        return exists ? prev.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...prev];
      });
      setEditing(null);
      notify("success", `Project "${saved.title}" saved and /work caches revalidated.`);
      router.refresh();
    });
  };

  const handleDelete = (p: ProjectAdminRecord) => {
    if (!window.confirm(`Permanently delete project "${p.title}"?`)) return;
    startTransition(async () => {
      const res = await deleteProject(p.id);
      if (!res.success) {
        notify("error", res.error || "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((item) => item.id !== p.id));
      notify("success", `Project "${p.title}" deleted.`);
      router.refresh();
    });
  };

  const handleSync = () => {
    startTransition(async () => {
      const res = await syncBaselineProjects();
      if (!res.success) {
        notify("error", res.error || "Failed to sync baseline projects.");
        return;
      }
      notify("success", "Baseline projects synced from siteData.ts.");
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
        <span className="text-xs font-mono text-zinc-400">{projects.length} PORTFOLIO PROJECTS</span>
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
            <span>Add Project</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0E0A24]/60 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.02] text-neutral-400 font-mono uppercase text-[10px] border-b border-white/[0.06]">
              <tr>
                <th className="py-3.5 px-6">Project &amp; Client</th>
                <th className="py-3.5 px-6">Industry</th>
                <th className="py-3.5 px-6">Linked Services</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {projects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-zinc-500">
                    No database projects found. Click &quot;Sync Baseline Data&quot; to import Narchuvai, Sri Pragyaa, Eththisai, and CIBB.
                  </td>
                </tr>
              ) : (
                projects.map((p) => (
                  <tr key={p.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-white flex items-center gap-1.5">
                        <span>{p.title}</span>
                        {p.is_featured && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
                      </div>
                      <div className="text-[11px] font-mono text-zinc-500">
                        {p.client} · /work/{p.slug}
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-[#B896FF]">{p.industry}</td>
                    <td className="py-4 px-6 font-mono text-zinc-400">{p.serviceIds?.length || 0} linked</td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold border ${
                          p.status === "published"
                            ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                            : "bg-amber-500/15 border-amber-500/30 text-amber-300"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap space-x-3">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="inline-flex items-center gap-1 text-[#B896FF] hover:text-white cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      {p.status === "published" && (
                        <Link
                          href={`/projects/${p.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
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
            className="bg-[#0B071E] border border-violet-500/25 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 text-zinc-100"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <h3 className="text-lg font-bold text-white">
                {editing.id ? "Edit Project" : "Create Project"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Client *</label>
                <input
                  type="text"
                  required
                  value={editing.client}
                  onChange={(e) => setEditing({ ...editing, client: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Category *</label>
                <input
                  type="text"
                  required
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Industry *</label>
                <input
                  type="text"
                  required
                  value={editing.industry}
                  onChange={(e) => setEditing({ ...editing, industry: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Hero Image URL</label>
                <input
                  type="text"
                  value={editing.hero_image}
                  onChange={(e) => setEditing({ ...editing, hero_image: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Status</label>
                <select
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as ProjectStatus })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                >
                  <option value="published">published</option>
                  <option value="draft">draft</option>
                  <option value="archived">archived</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">
                Tags / Deliverables (comma-separated)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs font-mono text-white"
              />
            </div>

            {serviceOptions.length > 0 && (
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-2">
                  Linked Services (project_services graph)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto p-3 rounded-xl bg-[#080417] border border-white/10">
                  {serviceOptions.map((svc) => {
                    const checked = (editing.serviceIds || []).includes(svc.id);
                    return (
                      <label key={svc.id} className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleServiceId(svc.id)}
                          className="accent-violet-500"
                        />
                        <span>{svc.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.is_featured}
                  onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                  className="accent-violet-500"
                />
                <span>Featured Showcase</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.is_verified}
                  onChange={(e) => setEditing({ ...editing, is_verified: e.target.checked })}
                  className="accent-emerald-500"
                />
                <span>Client Verified</span>
              </label>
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
                <span>Save Project</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
