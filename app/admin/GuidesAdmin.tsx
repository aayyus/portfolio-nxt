"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LuBookOpen, LuCheck, LuExternalLink, LuLoader, LuPencil, LuPlus, LuTrash2, LuX } from "react-icons/lu";
import type { Guide } from "@/lib/types";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-green-400/60";

const empty = { title: "", description: "", body: "" };

/** Write, edit, publish and delete guides (the /guides pages). */
export default function GuidesAdmin({ initialGuides }: { initialGuides: Guide[] }) {
  const [guides, setGuides] = useState(initialGuides);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function call(key: string, method: string, payload: unknown): Promise<boolean> {
    setBusy(key);
    setError("");
    try {
      const res = await fetch("/api/guides", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !Array.isArray(data)) {
        setError(data?.error ?? `Could not save (error ${res.status}). Try again.`);
        return false;
      }
      setGuides(data);
      return true;
    } catch {
      setError("Network error — try again.");
      return false;
    } finally {
      setBusy(null);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const current = guides.find((g) => g.id === editingId);
    const ok = current
      ? await call("save", "PUT", { ...form, id: current.id, published: current.published })
      : await call("save", "POST", { ...form, published: false });
    if (ok) cancel();
  }

  function edit(g: Guide) {
    setEditingId(g.id);
    setForm({ title: g.title, description: g.description, body: g.body });
    document.getElementById("guide-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function cancel() {
    setEditingId(null);
    setForm(empty);
  }

  function togglePublished(g: Guide) {
    if (!g.published && !confirm(`Publish "${g.title}"? It will be public and visible to Google.`)) return;
    call(`pub-${g.id}`, "PUT", { ...g, published: !g.published });
  }

  function remove(g: Guide) {
    if (!confirm(`Delete "${g.title}"? This cannot be undone.`)) return;
    if (editingId === g.id) cancel();
    call(`del-${g.id}`, "DELETE", { id: g.id });
  }

  return (
    <section className="mt-12 pb-16">
      <h2 className="flex items-center gap-2 text-xl font-bold">
        <LuBookOpen className="h-5 w-5 text-green-400" /> Guides
        <span className="text-sm font-normal text-white/40">({guides.length})</span>
      </h2>
      <p className="mt-2 text-sm text-white/50">
        Articles at /guides that help people find you on Google. Drafts are private until you
        publish them. They are not shown on the homepage, apart from a small footer link.
      </p>

      {error && (
        <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      <form id="guide-form" onSubmit={submit} className="glass gradient-border mt-4 scroll-mt-6 space-y-4 rounded-2xl p-5">
        <p className="text-sm font-semibold text-white/70">
          {editingId ? "Edit guide" : "Write a new guide"}
        </p>
        <input
          className={inputCls}
          placeholder="Title, e.g. How to set up a Klaviyo welcome flow for Shopify"
          value={form.title}
          maxLength={120}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          className={inputCls}
          placeholder="Summary: one or two sentences shown in Google results"
          rows={2}
          maxLength={300}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <textarea
          className={`${inputCls} font-mono leading-relaxed`}
          placeholder={"The guide itself.\n\n## Start a section with two hashes\n\n**Bold** with two stars. Lists start with - or 1."}
          rows={16}
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          required
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy === "save"}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-black disabled:opacity-50"
          >
            {busy === "save" ? (
              <LuLoader className="h-4 w-4 animate-spin" />
            ) : editingId ? (
              <LuCheck className="h-4 w-4" />
            ) : (
              <LuPlus className="h-4 w-4" />
            )}
            {editingId ? "Save changes" : "Save as draft"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancel}
              className="glass flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white/70 hover:text-white"
            >
              <LuX className="h-4 w-4" /> Cancel
            </button>
          )}
        </div>
      </form>

      <ul className="mt-4 space-y-3">
        {guides.map((g) => (
          <li key={g.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{g.title}</p>
              <p className="mt-1 flex items-center gap-2 text-xs text-white/40">
                <span
                  className={
                    g.published
                      ? "rounded-full bg-green-500/15 px-2 py-0.5 font-semibold text-green-300"
                      : "rounded-full bg-white/10 px-2 py-0.5 font-semibold text-white/60"
                  }
                >
                  {g.published ? "Published" : "Draft"}
                </span>
                <span className="truncate">/guides/{g.slug}</span>
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href={g.published ? `/guides/${g.slug}` : `/admin/preview/${g.slug}`}
                target="_blank"
                className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white/60 transition-colors hover:bg-white/5 hover:text-white"
              >
                {g.published ? "View" : "Preview"} <LuExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button
                onClick={() => togglePublished(g)}
                disabled={busy === `pub-${g.id}`}
                className="flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-green-300 transition-colors hover:bg-green-500/10 disabled:opacity-50"
              >
                {busy === `pub-${g.id}` && <LuLoader className="h-3.5 w-3.5 animate-spin" />}
                {g.published ? "Unpublish" : "Publish"}
              </button>
              <button
                onClick={() => edit(g)}
                aria-label={`Edit ${g.title}`}
                className="grid h-9 w-9 place-items-center rounded-lg text-white/40 transition-colors hover:bg-white/5 hover:text-white"
              >
                <LuPencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => remove(g)}
                disabled={busy === `del-${g.id}`}
                aria-label={`Delete ${g.title}`}
                className="grid h-9 w-9 place-items-center rounded-lg text-white/40 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
              >
                {busy === `del-${g.id}` ? <LuLoader className="h-4 w-4 animate-spin" /> : <LuTrash2 className="h-4 w-4" />}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
