import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { writeJson } from "@/lib/storage";
import { getAllGuides, slugify } from "@/lib/guides";
import type { Guide } from "@/lib/types";

export const dynamic = "force-dynamic";

function safeHandler(handler: (request: Request) => Promise<NextResponse>) {
  return async (request: Request) => {
    try {
      return await handler(request);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected server error";
      console.error(message);
      return NextResponse.json({ error: message }, { status: 500 });
    }
  };
}

const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
const today = () => new Date().toISOString().slice(0, 10);

/** Rebuild every cached page a guide change can show up on. */
async function save(guides: Guide[], slugs: string[]) {
  await writeJson("guides", guides);
  revalidatePath("/");
  revalidatePath("/guides");
  revalidatePath("/sitemap.xml");
  for (const slug of slugs) revalidatePath(`/guides/${slug}`);
  return NextResponse.json(guides);
}

function readFields(body: unknown) {
  const { title, description, body: text, published } = (body ?? {}) as Record<string, unknown>;
  if (
    typeof title !== "string" || !title.trim() ||
    typeof description !== "string" || !description.trim() ||
    typeof text !== "string" || !text.trim()
  ) {
    return null;
  }
  return {
    title: title.trim(),
    description: description.trim(),
    body: text.trim() + "\n",
    published: published === true,
  };
}

// Drafts are private, so the full list is for the admin only
export const GET = safeHandler(async () => {
  if (!isAdmin()) return unauthorized();
  return NextResponse.json(await getAllGuides());
});

export const POST = safeHandler(async (request) => {
  if (!isAdmin()) return unauthorized();
  const fields = readFields(await request.json().catch(() => null));
  if (!fields) {
    return NextResponse.json({ error: "Title, summary and text are all required" }, { status: 400 });
  }

  const guides = await getAllGuides();
  const base = slugify(fields.title) || "guide";
  let slug = base;
  for (let n = 2; guides.some((g) => g.slug === slug); n++) slug = `${base}-${n}`;

  const guide: Guide = { id: crypto.randomUUID(), slug, ...fields, date: today() };
  return save([guide, ...guides], [slug]);
});

// The address (slug) never changes after creation, so shared links keep working
export const PUT = safeHandler(async (request) => {
  if (!isAdmin()) return unauthorized();
  const body = await request.json().catch(() => null);
  const id = (body as { id?: unknown } | null)?.id;
  const fields = readFields(body);
  if (typeof id !== "string" || !fields) {
    return NextResponse.json({ error: "Title, summary and text are all required" }, { status: 400 });
  }

  const guides = await getAllGuides();
  const existing = guides.find((g) => g.id === id);
  if (!existing) return NextResponse.json({ error: "Guide not found" }, { status: 404 });

  const updated: Guide = {
    ...existing,
    ...fields,
    // The date shown is when it first went public
    date: fields.published && !existing.published ? today() : existing.date,
    updated: existing.published && fields.published ? today() : existing.updated,
  };
  return save(guides.map((g) => (g.id === id ? updated : g)), [existing.slug]);
});

export const DELETE = safeHandler(async (request) => {
  if (!isAdmin()) return unauthorized();
  const { id } = await request.json().catch(() => ({}));
  const guides = await getAllGuides();
  const existing = guides.find((g) => g.id === id);
  if (!existing) return NextResponse.json({ error: "Guide not found" }, { status: 404 });
  return save(guides.filter((g) => g.id !== id), [existing.slug]);
});
