"use client";

import React, { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2, RefreshCw, Loader2 } from "lucide-react";
import { deleteArticle, syncBaselineArticles } from "./actions";

export function SyncArticlesButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSync = () => {
    startTransition(async () => {
      const res = await syncBaselineArticles();
      if (!res.success) {
        alert(res.error || "Failed to sync baseline articles.");
        return;
      }
      router.refresh();
    });
  };

  return (
    <button
      type="button"
      onClick={handleSync}
      disabled={isPending}
      className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-200 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
    >
      {isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
      <span>Sync Baseline Data</span>
    </button>
  );
}

export function DeleteArticleButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!window.confirm(`Permanently delete article "${title}"?`)) return;
    startTransition(async () => {
      const res = await deleteArticle(id);
      if (!res.success) {
        alert(res.error || "Failed to delete article.");
        return;
      }
      router.refresh();
    });
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      aria-label={`Delete article ${title}`}
      className="inline-flex items-center gap-1 text-xs text-red-400/80 hover:text-red-300 transition-colors cursor-pointer disabled:opacity-40"
    >
      {isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
    </button>
  );
}
