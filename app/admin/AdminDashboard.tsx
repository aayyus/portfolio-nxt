"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Guide, ImageAlign, Project, Skill } from "@/lib/types";
import GuidesAdmin from "./GuidesAdmin";
import { getIcon, ICON_LABELS } from "@/lib/icons";
import {
  LuTrash2,
  LuPlus,
  LuLogOut,
  LuLoader,
  LuExternalLink,
  LuLayoutGrid,
  LuWrench,
  LuImagePlus,
  LuX,
  LuPencil,
  LuCheck,
  LuChevronUp,
  LuChevronDown,
  LuGripVertical,
} from "react-icons/lu";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-green-400/60";

const ALIGN_OPTIONS: { value: ImageAlign; label: string }[] = [
  { value: "top", label: "Top" },
  { value: "center", label: "Center" },
  { value: "bottom", label: "Bottom" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
];

// Written out in full so Tailwind's content scanner keeps these classes.
const OBJECT_POSITION: Record<ImageAlign, string> = {
  top: "object-top",
  center: "object-center",
  bottom: "object-bottom",
  left: "object-left",
  right: "object-right",
};

const emptyProject = {
  title: "",
  tag: "Shopify",
  link: "",
  cover: "",
  tech: [] as string[],
  align: "top" as ImageAlign,
};
const emptySkill = { text: "", description: "", icon: "SiShopify" };

export default function AdminDashboard({
  initialProjects,
  initialSkills,
  initialGuides,
}: {
  initialProjects: Project[];
  initialSkills: Skill[];
  initialGuides: Guide[];
}) {
  const router = useRouter();
  const [projects, setProjects] = useState(initialProjects);
  const [skills, setSkills] = useState(initialSkills);
  const [projectForm, setProjectForm] = useState(emptyProject);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [skillForm, setSkillForm] = useState(emptySkill);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Create one object URL per selected file and revoke it when replaced
  // or unmounted, instead of minting a fresh one on every render.
  useEffect(() => {
    if (!imageFile) {
      setImagePreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(imageFile);
    setImagePreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  /** Reads a fetch Response as JSON, distinguishing "server returned an
   * error" from "server returned something that isn't even JSON" (e.g. a
   * 500 HTML error page from an uncaught exception) — both used to look
   * like a generic "network error" even though the request reached the
   * server fine. */
  async function parseJsonResponse(
    res: Response
  ): Promise<{ data: any } | { message: string }> {
    let data: any;
    try {
      data = await res.json();
    } catch {
      return { message: `Server error (HTTP ${res.status}) — check the server logs.` };
    }
    if (!res.ok) {
      return { message: data?.error ?? `Request failed (HTTP ${res.status})` };
    }
    return { data };
  }

  async function call(
    url: string,
    method: "POST" | "PUT" | "DELETE",
    body: unknown,
    busyKey: string
  ): Promise<any[] | null> {
    setBusy(busyKey);
    setError("");
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await parseJsonResponse(res);
      if ("message" in result) {
        setError(result.message);
        return null;
      }
      return result.data;
    } catch {
      setError("Couldn't reach the server — check your connection and try again.");
      return null;
    } finally {
      setBusy(null);
    }
  }

  async function submitProject(e: React.FormEvent) {
    e.preventDefault();
    const isEdit = !!editingProjectId;
    const busyKey = isEdit ? "edit-project" : "add-project";
    setBusy(busyKey);
    setError("");
    try {
      // Multipart so an image file can ride along; the server names it
      // after the project title and stores the resulting path as cover.
      const fd = new FormData();
      fd.append("title", projectForm.title);
      fd.append("tag", projectForm.tag);
      fd.append("link", projectForm.link);
      fd.append("cover", projectForm.cover);
      fd.append("tech", JSON.stringify(projectForm.tech));
      fd.append("align", projectForm.align);
      if (imageFile) fd.append("image", imageFile);
      if (isEdit) fd.append("id", editingProjectId!);

      const res = await fetch("/api/projects", {
        method: isEdit ? "PATCH" : "POST",
        body: fd,
      });
      const result = await parseJsonResponse(res);
      if ("message" in result) {
        setError(result.message);
        return;
      }
      setProjects(result.data);
      cancelEditProject();
    } catch {
      setError("Couldn't reach the server — check your connection and try again.");
    } finally {
      setBusy(null);
    }
  }

  function startEditProject(p: Project) {
    setEditingProjectId(p.id);
    setProjectForm({
      title: p.title,
      tag: p.tag,
      link: p.link,
      cover: p.cover,
      tech: p.tech,
      align: p.align ?? "top",
    });
    setImageFile(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEditProject() {
    setEditingProjectId(null);
    setProjectForm(emptyProject);
    setImageFile(null);
  }

  // Index of the row being dragged, for drag-and-drop reordering
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  /** Move a project from one position to another and save the new order. */
  async function moveProject(from: number, to: number) {
    if (to < 0 || to >= projects.length || from === to) return;
    const previous = projects;
    const next = [...projects];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setProjects(next); // show it straight away
    const saved = await call("/api/projects", "PUT", { order: next.map((p) => p.id) }, "reorder");
    setProjects(saved ?? previous); // fall back if the save failed
  }

  async function deleteProject(id: string) {
    const updated = await call("/api/projects", "DELETE", { id }, `del-${id}`);
    if (updated) {
      setProjects(updated);
      if (editingProjectId === id) cancelEditProject();
    }
  }

  async function addSkill(e: React.FormEvent) {
    e.preventDefault();
    const updated = await call("/api/skills", "POST", skillForm, "add-skill");
    if (updated) {
      setSkills(updated);
      setSkillForm(emptySkill);
    }
  }

  async function deleteSkill(id: string) {
    const updated = await call("/api/skills", "DELETE", { id }, `del-${id}`);
    if (updated) setSkills(updated);
  }

  function toggleTech(name: string) {
    setProjectForm((f) => ({
      ...f,
      tech: f.tech.includes(name)
        ? f.tech.filter((t) => t !== name)
        : [...f.tech, name],
    }));
  }

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030705] text-white">
      <div className="orb orb-green -top-40 -left-40 h-[30rem] w-[30rem]" />
      <div className="orb orb-emerald top-1/2 -right-40 h-[30rem] w-[30rem]" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 py-10 sm:px-8">
        {/* Header */}
        <header className="glass flex items-center justify-between rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 text-sm font-black text-black">
              AS
            </span>
            <h1 className="text-lg font-bold">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="glass flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white/70 transition-colors hover:text-green-300"
            >
              View Site <LuExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={logout}
              className="glass flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white/70 transition-colors hover:text-red-400"
            >
              Logout <LuLogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {error && (
          <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </p>
        )}

        {/* Projects */}
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <LuLayoutGrid className="h-5 w-5 text-green-400" />
            Projects <span className="text-sm font-normal text-white/40">({projects.length})</span>
            {busy === "reorder" && <LuLoader className="h-4 w-4 animate-spin text-green-400" />}
          </h2>

          <form
            onSubmit={submitProject}
            className="glass gradient-border mt-4 space-y-4 rounded-2xl p-5"
          >
            {editingProjectId && (
              <div className="flex items-center justify-between rounded-lg bg-green-500/10 px-3 py-2 text-xs font-semibold text-green-300">
                Editing “{projects.find((p) => p.id === editingProjectId)?.title}”
                <button
                  type="button"
                  onClick={cancelEditProject}
                  className="flex items-center gap-1 text-white/50 transition-colors hover:text-white"
                >
                  <LuX className="h-3.5 w-3.5" /> Cancel
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                className={inputCls}
                placeholder="Title *"
                value={projectForm.title}
                onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder="Tag (e.g. Shopify) *"
                value={projectForm.tag}
                onChange={(e) => setProjectForm({ ...projectForm, tag: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder="Live link (https://…) *"
                value={projectForm.link}
                onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder={
                  imageFile ? "Using uploaded image" : "Cover image (/name.png or https://…)"
                }
                value={projectForm.cover}
                disabled={!!imageFile}
                onChange={(e) => setProjectForm({ ...projectForm, cover: e.target.value })}
              />
            </div>

            {/* Image upload — saved as <title-slug>.<ext> in /public */}
            <div className="flex flex-wrap items-center gap-3">
              <label className="glass flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/20 px-4 py-2.5 text-xs font-semibold text-white/70 transition-all hover:border-green-400/50 hover:text-green-300">
                <LuImagePlus className="h-4 w-4" />
                {imageFile ? "Change image" : "Upload cover image"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="hidden"
                  onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                />
              </label>
              {imageFile && (
                <span className="flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-1.5 text-xs text-green-300">
                  {imageFile.name} ({(imageFile.size / 1024 / 1024).toFixed(1)} MB)
                  <button
                    type="button"
                    aria-label="Remove selected image"
                    onClick={() => setImageFile(null)}
                    className="text-white/50 transition-colors hover:text-red-400"
                  >
                    <LuX className="h-3.5 w-3.5" />
                  </button>
                </span>
              )}
              <span className="text-[11px] text-white/30">
                {editingProjectId
                  ? "Leave blank to keep the current image (max 4 MB)"
                  : "Saved as the project title, e.g. “My Store” → my-store.png (max 4 MB)"}
              </span>
            </div>

            {/* Cover alignment + live preview */}
            {(imageFile || projectForm.cover) && (
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/5">
                  <Image
                    src={imagePreviewUrl ?? projectForm.cover}
                    alt="Cover preview"
                    fill
                    unoptimized
                    className={`object-cover ${OBJECT_POSITION[projectForm.align]}`}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {ALIGN_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setProjectForm({ ...projectForm, align: opt.value })}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                        projectForm.align === opt.value
                          ? "bg-gradient-to-r from-green-500 to-emerald-600 text-black"
                          : "glass text-white/60 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {Object.entries(ICON_LABELS).map(([name, label]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleTech(name)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    projectForm.tech.includes(name)
                      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-black"
                      : "glass text-white/60 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={busy === "add-project" || busy === "edit-project"}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-black transition-all hover:shadow-[0_0_24px_rgba(34,197,94,0.4)] disabled:opacity-50"
            >
              {busy === "add-project" || busy === "edit-project" ? (
                <LuLoader className="h-4 w-4 animate-spin" />
              ) : editingProjectId ? (
                <LuCheck className="h-4 w-4" />
              ) : (
                <LuPlus className="h-4 w-4" />
              )}
              {editingProjectId ? "Save Changes" : "Add Project"}
            </button>
          </form>

          <ul className="mt-4 space-y-2">
            {projects.map((p, i) => (
              <li
                key={p.id}
                draggable={busy !== "reorder"}
                onDragStart={(e) => {
                  setDragIndex(i);
                  e.dataTransfer.effectAllowed = "move";
                }}
                onDragOver={(e) => {
                  if (dragIndex === null) return;
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragIndex !== null) moveProject(dragIndex, i);
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`glass flex items-center justify-between gap-4 rounded-xl px-3 py-3 transition-opacity ${
                  editingProjectId === p.id ? "ring-1 ring-green-400/50" : ""
                } ${dragIndex === i ? "opacity-40" : ""} ${
                  dragIndex !== null && dragIndex !== i ? "hover:ring-1 hover:ring-green-400/40" : ""
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <LuGripVertical
                    aria-hidden
                    className="h-4 w-4 shrink-0 cursor-grab text-white/30 active:cursor-grabbing"
                  />
                  <span className="w-6 shrink-0 text-center text-xs tabular-nums text-white/40">
                    {i + 1}
                  </span>
                  <div className="flex shrink-0 flex-col">
                    <button
                      type="button"
                      onClick={() => moveProject(i, i - 1)}
                      disabled={i === 0 || busy === "reorder"}
                      aria-label={`Move ${p.title} up`}
                      className="grid h-5 w-7 place-items-center rounded text-white/40 transition-colors hover:bg-green-500/10 hover:text-green-300 disabled:opacity-20"
                    >
                      <LuChevronUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveProject(i, i + 1)}
                      disabled={i === projects.length - 1 || busy === "reorder"}
                      aria-label={`Move ${p.title} down`}
                      className="grid h-5 w-7 place-items-center rounded text-white/40 transition-colors hover:bg-green-500/10 hover:text-green-300 disabled:opacity-20"
                    >
                      <LuChevronDown className="h-4 w-4" />
                    </button>
                  </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {p.title}{" "}
                    <span className="ml-2 rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-green-300">
                      {p.tag}
                    </span>
                  </p>
                  <p className="truncate text-xs text-white/40">{p.link}</p>
                </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <div className="hidden items-center gap-2 text-white/40 sm:flex">
                    {p.tech.map((t) => {
                      const Icon = getIcon(t);
                      return <Icon key={t} className="h-4 w-4" />;
                    })}
                  </div>
                  <button
                    onClick={() => startEditProject(p)}
                    aria-label={`Edit ${p.title}`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-white/40 transition-colors hover:bg-green-500/10 hover:text-green-300"
                  >
                    <LuPencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteProject(p.id)}
                    disabled={busy === `del-${p.id}`}
                    aria-label={`Delete ${p.title}`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-white/40 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                  >
                    {busy === `del-${p.id}` ? (
                      <LuLoader className="h-4 w-4 animate-spin" />
                    ) : (
                      <LuTrash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <LuWrench className="h-5 w-5 text-green-400" />
            Skills <span className="text-sm font-normal text-white/40">({skills.length})</span>
          </h2>

          <form
            onSubmit={addSkill}
            className="glass gradient-border mt-4 space-y-4 rounded-2xl p-5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                className={inputCls}
                placeholder="Name *"
                value={skillForm.text}
                onChange={(e) => setSkillForm({ ...skillForm, text: e.target.value })}
              />
              <input
                className={`${inputCls} sm:col-span-2`}
                placeholder="Short description *"
                value={skillForm.description}
                onChange={(e) => setSkillForm({ ...skillForm, description: e.target.value })}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(ICON_LABELS).map(([name, label]) => {
                const Icon = getIcon(name);
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSkillForm({ ...skillForm, icon: name })}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      skillForm.icon === name
                        ? "bg-gradient-to-r from-green-500 to-emerald-600 text-black"
                        : "glass text-white/60 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </button>
                );
              })}
            </div>
            <button
              type="submit"
              disabled={busy === "add-skill"}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-black transition-all hover:shadow-[0_0_24px_rgba(34,197,94,0.4)] disabled:opacity-50"
            >
              {busy === "add-skill" ? (
                <LuLoader className="h-4 w-4 animate-spin" />
              ) : (
                <LuPlus className="h-4 w-4" />
              )}
              Add Skill
            </button>
          </form>

          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {skills.map((s) => {
              const Icon = getIcon(s.icon);
              return (
                <li
                  key={s.id}
                  className="glass flex items-center justify-between gap-3 rounded-xl px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="glass grid h-9 w-9 shrink-0 place-items-center rounded-lg">
                      <Icon className="h-4 w-4 text-green-400" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{s.text}</p>
                      <p className="truncate text-xs text-white/40">{s.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteSkill(s.id)}
                    disabled={busy === `del-${s.id}`}
                    aria-label={`Delete ${s.text}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white/40 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                  >
                    {busy === `del-${s.id}` ? (
                      <LuLoader className="h-4 w-4 animate-spin" />
                    ) : (
                      <LuTrash2 className="h-4 w-4" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <GuidesAdmin initialGuides={initialGuides} />
      </div>
    </main>
  );
}
