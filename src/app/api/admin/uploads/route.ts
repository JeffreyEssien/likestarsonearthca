import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { BUILTIN_MEDIA_ITEMS } from "@/lib/siteContentDefaults";
import type { CmsMediaItem } from "@/lib/siteContentTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ items?: CmsMediaItem[] }>("media-library");
    if (res.ok) {
      const uploads = Array.isArray(res.data?.items) ? res.data.items : [];
      return NextResponse.json({ items: [...uploads, ...BUILTIN_MEDIA_ITEMS], source: "test-db" });
    }
  }

  const db = await readAdminDb();
  const uploads = Array.isArray(db.mediaLibrary) ? db.mediaLibrary : [];
  return NextResponse.json({ items: [...uploads, ...BUILTIN_MEDIA_ITEMS], source: "local-json" });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const form = await request.formData();
    const file = form.get("file");
    const folder = form.get("folder") === "site" ? "site" : "campaigns";
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select an image file." }, { status: 400 });
    }
    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json({ error: "Only PNG, JPEG, WebP, or SVG images are supported." }, { status: 400 });
    }
    if (file.size > 3 * 1024 * 1024) {
      return NextResponse.json({ error: "Image must be smaller than 3 MB." }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const dataUrl = `data:${file.type};base64,${bytes.toString("base64")}`;
    const label = file.name.replace(/\.[^.]+$/, "") || `${folder}_${Date.now().toString(36)}`;

    if (isPhpApiEnabled()) {
      const res = await phpFetch<{ url?: string; item?: CmsMediaItem }>("media-library", {
        method: "POST",
        body: { dataUrl, label },
      });
      if (res.ok && res.data?.url) {
        return NextResponse.json({ url: res.data.url, storage: "staging-namecheap", item: res.data.item });
      }
      return NextResponse.json({ error: res.error || "Unable to upload image to staging server." }, { status: res.status || 500 });
    }

    const fileName = `${folder}_${Date.now().toString(36)}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
    let url = "";
    let storage: "public-disk" | "inline-preview" = "public-disk";

    try {
      await mkdir(uploadDir, { recursive: true });
      await writeFile(path.join(uploadDir, fileName), bytes);
      url = `/uploads/${folder}/${fileName}`;
    } catch {
      url = dataUrl;
      storage = "inline-preview";
    }

    const mediaItem: CmsMediaItem = {
      id: `med_${Date.now().toString(36)}`,
      url,
      label,
      source: "upload",
      uploadedAt: new Date().toISOString().slice(0, 10),
    };
    await mutateAdminDb((db) => {
      db.mediaLibrary = [mediaItem, ...(db.mediaLibrary || [])].slice(0, 80);
    });
    return NextResponse.json({ url, storage, item: mediaItem });
  } catch {
    return NextResponse.json({ error: "Unable to process uploaded image." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing media id." }, { status: 400 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch(`media-library?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok) return NextResponse.json({ error: res.error || "Delete failed." }, { status: res.status || 500 });
    return NextResponse.json({ ok: true });
  }

  await mutateAdminDb((db) => {
    db.mediaLibrary = (db.mediaLibrary || []).filter((m) => m.id !== id);
  });
  return NextResponse.json({ ok: true });
}
