"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  upsertCaseStudy,
  deleteCaseStudy,
  syncBaselineCaseStudies,
  CaseStudyInput,
  CaseStudyStatus,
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
  ShieldCheck,
} from "lucide-react";

export interface CaseStudyAdminRecord {
  id: string;
  slug: string;
  project_id: string | null;
  client: string;
  title: string;
  headline: string;
  challenge: string;
  strategy: string;
  execution: string;
  results: string;
  accent_color: string | null;
  hero_image: string;
  tag: string | null;
  status: CaseStudyStatus | string;
}

export interface ProjectOption {
  id: string;
  title: string;
}

interface Props {
  initialCaseStudies: CaseStudyAdminRecord[];
  projectOptions: ProjectOption[];
}

export function CaseStudiesDeskClient({ initialCaseStudies, projectOptions }: Props) {
  const router = useRouter();
  const [caseStudies, setCaseStudies] = useState<CaseStudyAdminRecord[]>(initialCaseStudies);
  const [editing, setEditing] = useState<CaseStudyInput | null>(null);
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
      project_id: "",
      client: "",
      headline: "",
      challenge: "",
      strategy: "",
      execution: "",
      results: "",
      hero_image: "/images/case-studies/narchuvai.jpg",
      tag: "Brand Strategy",
      status: "draft",
      clientVerifiedConfirmed: false,
    });
  };

  const openEdit = (cs: CaseStudyAdminRecord) => {
    setEditing({
      id: cs.id,
      title: cs.title,
      slug: cs.slug,
      project_id: cs.project_id || "",
      client: cs.client,
      headline: cs.headline,
      challenge: cs.challenge,
      strategy: cs.strategy,
      execution: cs.execution,
      results: cs.results,
      accent_color: cs.accent_color || undefined,
      hero_image: cs.hero_image,
      tag: cs.tag || "",
      status: (cs.status as CaseStudyStatus) || "draft",
      clientVerifiedConfirmed: cs.status === "published",
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    startTransition(async () => {
      const res = await upsertCaseStudy(editing);
      if (!res.success || !res.data) {
        notify("error", res.error || "Failed to save case study.");
        return;
      }
      const saved = res.data as CaseStudyAdminRecord;
      setCaseStudies((prev) => {
        const exists = prev.some((c) => c.id === saved.id);
        return exists ? prev.map((c) => (c.id === saved.id ? saved : c)) : [saved, ...prev];
      });
      setEditing(null);
      notify("success", `Case study "${saved.title}" saved and /case-studies revalidated.`);
      router.refresh();
    });
  };

  const handleDelete = (cs: CaseStudyAdminRecord) => {
    if (!window.confirm(`Permanently delete case study "${cs.title}"?`)) return;
    startTransition(async () => {
      const res = await deleteCaseStudy(cs.id);
      if (!res.success) {
        notify("error", res.error || "Failed to delete case study.");
        return;
      }
      setCaseStudies((prev) => prev.filter((item) => item.id !== cs.id));
      notify("success", `Case study "${cs.title}" deleted.`);
      router.refresh();
    });
  };

  const handleSync = () => {
    startTransition(async () => {
      const res = await syncBaselineCaseStudies();
      if (!res.success) {
        notify("error", res.error || "Failed to sync baseline case studies.");
        return;
      }
      if (Array.isArray(res.data)) {
        setCaseStudies(res.data as CaseStudyAdminRecord[]);
      }
      notify("success", "Baseline case studies synced from siteData.ts.");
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
        <span className="text-xs font-mono text-zinc-400">{caseStudies.length} CASE STUDIES</span>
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
            <span>Add Case Study</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0E0A24]/60 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.02] text-neutral-400 font-mono uppercase text-[10px] border-b border-white/[0.06]">
              <tr>
                <th className="py-3.5 px-6">Title &amp; Slug</th>
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Tag</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {caseStudies.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-zinc-500">
                    No database case studies found. Click &quot;Sync Baseline Data&quot; to import Narchuvai Foods.
                  </td>
                </tr>
              ) : (
                caseStudies.map((cs) => (
                  <tr key={cs.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-white">{cs.title}</div>
                      <div className="text-[11px] font-mono text-zinc-500">/case-studies/{cs.slug}</div>
                    </td>
                    <td className="py-4 px-6 text-zinc-200">{cs.client}</td>
                    <td className="py-4 px-6 font-mono text-[#B896FF]">{cs.tag || "Brand Strategy"}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold border ${
                          cs.status === "published"
                            ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                            : "bg-amber-500/15 border-amber-500/30 text-amber-300"
                        }`}
                      >
                        {cs.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap space-x-3">
                      <button
                        type="button"
                        onClick={() => openEdit(cs)}
                        className="inline-flex items-center gap-1 text-[#B896FF] hover:text-white cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      {cs.status === "published" && (
                        <Link
                          href={`/case-studies/${cs.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(cs)}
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
                {editing.id ? "Edit Case Study" : "Create Case Study"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Title *</label>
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
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Tag</label>
                <input
                  type="text"
                  value={editing.tag || ""}
                  onChange={(e) => setEditing({ ...editing, tag: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Linked Project</label>
                <select
                  value={editing.project_id || ""}
                  onChange={(e) => setEditing({ ...editing, project_id: e.target.value || null })}
                  className="w-full px-3 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                >
                  <option value="">None</option>
                  {projectOptions.map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Headline *</label>
              <input
                type="text"
                required
                value={editing.headline}
                onChange={(e) => setEditing({ ...editing, headline: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Challenge *</label>
                <textarea
                  rows={3}
                  value={editing.challenge}
                  onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Strategy *</label>
                <textarea
                  rows={3}
                  value={editing.strategy}
                  onChange={(e) => setEditing({ ...editing, strategy: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Execution *</label>
                <textarea
                  rows={3}
                  value={editing.execution}
                  onChange={(e) => setEditing({ ...editing, execution: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Engagement Status / Results *</label>
                <textarea
                  rows={3}
                  value={editing.results}
                  onChange={(e) => setEditing({ ...editing, results: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Status</label>
                <select
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as CaseStudyStatus })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                >
                  <option value="draft">draft</option>
                  <option value="published">published</option>
                  <option value="archived">archived</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-xs text-emerald-300 cursor-pointer pt-4">
                <input
                  type="checkbox"
                  checked={Boolean(editing.clientVerifiedConfirmed)}
                  onChange={(e) =>
                    setEditing({ ...editing, clientVerifiedConfirmed: e.target.checked })
                  }
                  className="accent-emerald-500"
                />
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Verified client consent obtained (Publish Gate)</span>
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
                <span>Save Case Study</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
