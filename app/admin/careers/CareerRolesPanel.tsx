"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  upsertCareerRole,
  deleteCareerRole,
  syncBaselineCareerRoles,
  CareerRoleInput,
  CareerRoleStatus,
} from "./actions";
import { slugify } from "@/lib/utils/readingTime";
import { PlusCircle, Edit, Trash2, RefreshCw, CheckCircle2, AlertCircle, Loader2, X, Briefcase } from "lucide-react";

export interface CareerRoleRecord {
  id: string;
  slug: string;
  title: string;
  department: string | null;
  employment_type: string | null;
  location: string | null;
  badge: string | null;
  status: CareerRoleStatus | string;
}

interface Props {
  initialRoles: CareerRoleRecord[];
}

export function CareerRolesPanel({ initialRoles }: Props) {
  const router = useRouter();
  const [roles, setRoles] = useState<CareerRoleRecord[]>(initialRoles);
  const [editing, setEditing] = useState<CareerRoleInput | null>(null);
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
      department: "Creative",
      employment_type: "Full-time",
      location: "Chennai",
      badge: "",
      status: "published",
    });
  };

  const openEdit = (role: CareerRoleRecord) => {
    setEditing({
      id: role.id,
      title: role.title,
      slug: role.slug,
      department: role.department || "Creative",
      employment_type: role.employment_type || "Full-time",
      location: role.location || "Chennai",
      badge: role.badge || "",
      status: (role.status as CareerRoleStatus) || "published",
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    startTransition(async () => {
      const res = await upsertCareerRole(editing);
      if (!res.success || !res.data) {
        notify("error", res.error || "Failed to save role.");
        return;
      }
      const saved = res.data as CareerRoleRecord;
      setRoles((prev) => {
        const exists = prev.some((r) => r.id === saved.id);
        return exists ? prev.map((r) => (r.id === saved.id ? saved : r)) : [saved, ...prev];
      });
      setEditing(null);
      notify("success", `Career role "${saved.title}" saved and /careers revalidated.`);
      router.refresh();
    });
  };

  const handleDelete = (role: CareerRoleRecord) => {
    if (!window.confirm(`Delete career role "${role.title}"?`)) return;
    startTransition(async () => {
      const res = await deleteCareerRole(role.id);
      if (!res.success) {
        notify("error", res.error || "Failed to delete role.");
        return;
      }
      setRoles((prev) => prev.filter((r) => r.id !== role.id));
      notify("success", `Career role "${role.title}" deleted.`);
      router.refresh();
    });
  };

  const handleSync = () => {
    startTransition(async () => {
      const res = await syncBaselineCareerRoles();
      if (!res.success) {
        notify("error", res.error || "Failed to sync roles.");
        return;
      }
      if (Array.isArray(res.data)) {
        setRoles(res.data as CareerRoleRecord[]);
      }
      notify("success", "Baseline roles from siteData.ts synced to career_roles.");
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
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#B896FF]" />
            <span>Open Positions ({roles.length})</span>
          </h2>
          <p className="text-xs text-zinc-400">Create, edit, publish, or archive live roles displayed on /careers.</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSync}
            disabled={isPending}
            className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sync Baseline Roles</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-[0_0_20px_rgba(124,58,237,0.3)] cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add Career Role</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0E0A24]/60 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.02] text-neutral-400 font-mono uppercase text-[10px] border-b border-white/[0.06]">
              <tr>
                <th className="py-3.5 px-6">Role &amp; Slug</th>
                <th className="py-3.5 px-6">Department</th>
                <th className="py-3.5 px-6">Type / Location</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {roles.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-zinc-500">
                    No database career roles found. Click &quot;Sync Baseline Roles&quot; or &quot;Add Career Role&quot;.
                  </td>
                </tr>
              ) : (
                roles.map((r) => (
                  <tr key={r.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-6">
                      <div className="font-semibold text-white">{r.title}</div>
                      <div className="text-[11px] font-mono text-zinc-500">{r.slug}</div>
                    </td>
                    <td className="py-4 px-6 font-mono text-zinc-300">{r.department || "—"}</td>
                    <td className="py-4 px-6 text-zinc-300">
                      {r.employment_type || "Full-time"} · {r.location || "Chennai"}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold border ${
                          r.status === "published"
                            ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                            : "bg-amber-500/15 border-amber-500/30 text-amber-300"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-3">
                      <button
                        type="button"
                        onClick={() => openEdit(r)}
                        className="inline-flex items-center gap-1 text-[#B896FF] hover:text-white cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(r)}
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
            className="bg-[#0B071E] border border-violet-500/25 rounded-3xl max-w-lg w-full p-6 space-y-4 text-zinc-100"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <h3 className="text-lg font-bold text-white">
                {editing.id ? "Edit Career Role" : "Create Career Role"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Role Title *</label>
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

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Slug</label>
                <input
                  type="text"
                  required
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Department</label>
                <input
                  type="text"
                  value={editing.department}
                  onChange={(e) => setEditing({ ...editing, department: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Employment Type</label>
                <input
                  type="text"
                  value={editing.employment_type}
                  onChange={(e) => setEditing({ ...editing, employment_type: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Location</label>
                <input
                  type="text"
                  value={editing.location}
                  onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Status</label>
                <select
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as CareerRoleStatus })}
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                >
                  <option value="published">published</option>
                  <option value="draft">draft</option>
                  <option value="archived">archived</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1">Badge (optional)</label>
                <input
                  type="text"
                  value={editing.badge || ""}
                  onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                  placeholder="hot / new"
                  className="w-full px-3.5 py-2 bg-[#080417] border border-white/10 rounded-xl text-xs text-white"
                />
              </div>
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
                <span>Save Role</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
