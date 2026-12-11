import crypto from "crypto";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { readJson, writeJson, writeBinary } from "@/lib/storage";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

/** Catches thrown errors (e.g. from lib/storage.ts) and turns them into a
 * real JSON response instead of Next's default HTML 500 page — otherwise
 * the client's res.json() call throws too and the real error is lost
 * behind a generic "network error". */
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

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // stay under Vercel's request limit
const IMAGE_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

const ALIGNS = new Set(["top", "center", "bottom", "left", "right"]);

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Parses and validates the shared fields for both add and edit, and
 * uploads a new cover image when one was attached. Returns either the
 * parsed fields or a NextResponse to return immediately on error. */
async function parseProjectForm(
  form: FormData
): Promise<
  | {
      title: string;
      tag: string;
      link: string;
      cover: string;
      tech: string[];
      align: Project["align"];
    }
  | NextResponse
> {
  const title = String(form.get("title") ?? "").trim();
  const tag = String(form.get("tag") ?? "").trim();
  const link = String(form.get("link") ?? "").trim();
  let cover = String(form.get("cover") ?? "").trim();
  const alignRaw = String(form.get("align") ?? "top").trim();
  const align = (ALIGNS.has(alignRaw) ? alignRaw : "top") as Project["align"];
  let tech: string[] = [];
  try {
    const parsed = JSON.parse(String(form.get("tech") ?? "[]"));
    if (Array.isArray(parsed)) tech = parsed.filter((t) => typeof t === "string");
  } catch {}

  if (!title || !tag || !link) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  // Uploaded image wins over a pasted cover path; it's saved under the
  // project's title, e.g. "My Store" -> public/my-store.png -> /my-store.png
  const image = form.get("image");
  if (image instanceof File && image.size > 0) {
    const ext = IMAGE_EXT[image.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Image must be PNG, JPEG, WebP, or GIF" },
        { status: 400 }
      );
    }
    if (image.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Image is too large — keep it under 4 MB" },
        { status: 400 }
      );
    }
    const slug = slugify(title);
    if (!slug) {
      return NextResponse.json({ error: "Title must contain letters or numbers" }, { status: 400 });
    }
    cover = await writeBinary(
      `${slug}.${ext}`,
      Buffer.from(await image.arrayBuffer()),
      image.type
    );
  }

  if (!cover) {
    return NextResponse.json(
      { error: "Add a cover image — upload a file or paste a path/URL" },
      { status: 400 }
    );
  }
  if (!cover.startsWith("/") && !cover.startsWith("https://")) {
    return NextResponse.json(
      { error: "Cover must be a /public path or an https:// URL" },
      { status: 400 }
    );
  }

  return { title, tag, link, cover, tech, align };
}

export const GET = safeHandler(async () => {
  const projects = await readJson<Project[]>("projects");
  return NextResponse.json(projects);
});

export const POST = safeHandler(async (request: Request) => {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const parsed = await parseProjectForm(form);
  if (parsed instanceof NextResponse) return parsed;

  const projects = await readJson<Project[]>("projects");
  const project: Project = { id: crypto.randomUUID(), ...parsed };
  const updated = [project, ...projects];
  await writeJson("projects", updated);
  revalidatePath("/");
  return NextResponse.json(updated);
});

export const PATCH = safeHandler(async (request: Request) => {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const id = String(form.get("id") ?? "").trim();
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const parsed = await parseProjectForm(form);
  if (parsed instanceof NextResponse) return parsed;

  const projects = await readJson<Project[]>("projects");
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const updated = [...projects];
  updated[index] = { ...projects[index], ...parsed, id };
  await writeJson("projects", updated);
  revalidatePath("/");
  return NextResponse.json(updated);
});

export const DELETE = safeHandler(async (request: Request) => {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await request.json().catch(() => ({}));
  if (typeof id !== "string") {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const projects = await readJson<Project[]>("projects");
  const updated = projects.filter((p) => p.id !== id);
  if (updated.length === projects.length) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }
  await writeJson("projects", updated);
  revalidatePath("/");
  return NextResponse.json(updated);
});

/** Reorder: body is { order: string[] }, every project id exactly once, in the new order. */
export const PUT = safeHandler(async (request: Request) => {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { order } = await request.json().catch(() => ({}));
  const projects = await readJson<Project[]>("projects");
  const byId = new Map(projects.map((p) => [p.id, p]));

  if (
    !Array.isArray(order) ||
    order.length !== projects.length ||
    new Set(order).size !== order.length ||
    !order.every((id) => typeof id === "string" && byId.has(id))
  ) {
    return NextResponse.json(
      { error: "The project list changed elsewhere — reload the page and try again." },
      { status: 409 }
    );
  }

  const updated = order.map((id: string) => byId.get(id)!);
  await writeJson("projects", updated);
  revalidatePath("/");
  return NextResponse.json(updated);
});
