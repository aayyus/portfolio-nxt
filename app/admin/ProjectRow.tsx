"use client";

import React from "react";
import { Reorder, useDragControls } from "framer-motion";
import type { Project } from "@/lib/types";
import { getIcon } from "@/lib/icons";
import {
  LuChevronDown,
  LuChevronUp,
  LuGripVertical,
  LuLoader,
  LuPencil,
  LuTrash2,
} from "react-icons/lu";

/**
 * One draggable project row. Dragging starts only from the grip handle, so
 * the buttons in the row still click normally; it works with a mouse,
 * a trackpad and touch.
 */
export default function ProjectRow({
  p,
  i,
  total,
  busy,
  editing,
  onMove,
  onDragEnd,
  onEdit,
  onDelete,
}: {
  p: Project;
  i: number;
  total: number;
  busy: string | null;
  editing: boolean;
  onMove: (from: number, to: number) => void;
  onDragEnd: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const controls = useDragControls();
  const projects = { length: total };
  const moveProject = onMove;
  const startEditProject = () => onEdit();
  const deleteProject = () => onDelete();

  return (
    <Reorder.Item
      value={p}
      dragListener={false}
      dragControls={controls}
      onDragEnd={onDragEnd}
      whileDrag={{ scale: 1.02, boxShadow: "0 12px 32px rgba(0,0,0,0.5)", zIndex: 10 }}
      className={`glass relative flex items-center justify-between gap-4 rounded-xl px-3 py-3 ${
        editing ? "ring-1 ring-green-400/50" : ""
      }`}
    >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    onPointerDown={(e) => {
                      if (busy === "reorder") return;
                      e.preventDefault();
                      controls.start(e);
                    }}
                    title="Drag to reorder"
                    className="grid h-9 w-6 shrink-0 cursor-grab touch-none place-items-center text-white/40 hover:text-green-300 active:cursor-grabbing"
                  >
                    <LuGripVertical aria-hidden className="h-4 w-4" />
                  </span>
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
                    onClick={() => startEditProject()}
                    aria-label={`Edit ${p.title}`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-white/40 transition-colors hover:bg-green-500/10 hover:text-green-300"
                  >
                    <LuPencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteProject()}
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
    </Reorder.Item>
  );
}
