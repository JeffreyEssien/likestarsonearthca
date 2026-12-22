import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminActor } from "@/server/auth/adminAuth";

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select an image file." }, { status: 400 });
    }
    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json({ error: "Only PNG, JPEG, or WebP images are supported." }, { status: 400 });
    }
    if (file.size > 2 * 1024 * 1024) {
      return NextResponse.json({ error: "Image must be smaller than 2 MB." }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const fileName = `campaign_${Date.now().toString(36)}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads", "campaigns");

    try {
      await mkdir(uploadDir, { recursive: true });
      await writeFile(path.join(uploadDir, fileName), bytes);
      return NextResponse.json({
        url: `/uploads/campaigns/${fileName}`,
        storage: "public-disk",
      });
    } catch {
      // Read-only serverless filesystem fallback: return inline preview data URI
      const dataUrl = `data:${file.type};base64,${bytes.toString("base64")}`;
      return NextResponse.json({
        url: dataUrl,
        storage: "inline-preview",
        note: "Preview attached inline. For live email sends on Vercel, host images on Vercel Blob / Cloudinary or use a Studio Photo URL.",
      });
    }
  } catch {
    return NextResponse.json({ error: "Unable to process uploaded image." }, { status: 500 });
  }
}
