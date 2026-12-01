import bundled from "@/data/guides.json";
import { readJson } from "./storage";
import type { Guide } from "./types";

/**
 * All guides, drafts included. Until the first save from the admin panel
 * there is no "guides" row in the database, so this falls back to the
 * starter guides bundled with the build (also used if the database is down).
 */
export async function getAllGuides(): Promise<Guide[]> {
  try {
    return await readJson<Guide[]>("guides");
  } catch {
    return bundled as Guide[];
  }
}

/** Published guides only, newest first: what visitors and search engines see. */
export async function getPublishedGuides(): Promise<Guide[]> {
  const guides = await getAllGuides();
  return guides
    .filter((g) => g.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
