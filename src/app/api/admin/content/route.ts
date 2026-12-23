import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { DEFAULT_SITE_CONTENT, mergeSiteContent } from "@/lib/siteContentDefaults";
import type { SiteContent, SiteContentSectionKey } from "@/lib/siteContentTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

const VALID_SECTIONS: SiteContentSectionKey[] = ["brand", "home", "about", "programs", "pricing", "visit"];

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ content?: Partial<SiteContent> | null }>("site-content");
    if (res.ok) {
      return NextResponse.json({
        content: mergeSiteContent(res.data?.content),
        hasCustomOverrides: Boolean(res.data?.content),
        source: "test-db",
      });
    }
  }

  const db = await readAdminDb();
  return NextResponse.json({
    content: mergeSiteContent(db.siteContent),
    hasCustomOverrides: Boolean(db.siteContent && Object.keys(db.siteContent).length > 0),
    source: "local-json",
  });
}

export async function PUT(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const body = (await request.json()) as { section?: SiteContentSectionKey; data?: unknown; content?: Partial<SiteContent> };

  if (isPhpApiEnabled()) {
    const existing = await phpFetch<{ content?: Partial<SiteContent> | null }>("site-content");
    const current = mergeSiteContent(existing.data?.content);
    let next = current;
    if (body.section && VALID_SECTIONS.includes(body.section) && body.data !== undefined) {
      next = mergeSiteContent({ ...current, [body.section]: body.data as SiteContent[typeof body.section] });
    } else if (body.content) {
      next = mergeSiteContent(body.content);
    }
    const saveRes = await phpFetch<{ content?: SiteContent }>("site-content", {
      method: "PUT",
      body: { section: body.section || "full", content: next },
    });
    if (!saveRes.ok) {
      return NextResponse.json({ error: saveRes.error || "Unable to save CMS content to test DB." }, { status: saveRes.status || 500 });
    }
    revalidatePath("/", "layout");
    return NextResponse.json({ content: next, source: "test-db" });
  }

  const saved = await mutateAdminDb((db) => {
    const current = mergeSiteContent(db.siteContent);
    if (body.section && VALID_SECTIONS.includes(body.section) && body.data !== undefined) {
      const next: SiteContent = { ...current, [body.section]: body.data as SiteContent[typeof body.section] };
      db.siteContent = mergeSiteContent(next);
      recordAudit(db, {
        actor: actor.name, actorRole: actor.role, category: "record", action: "site_content_updated",
        target: `CMS · ${body.section}`, detail: `Updated website text & images in "${body.section}"`, source: "Admin CMS",
      });
      return db.siteContent as SiteContent;
    }
    if (body.content) {
      db.siteContent = mergeSiteContent(body.content);
      return db.siteContent as SiteContent;
    }
    return current;
  });

  revalidatePath("/", "layout");
  return NextResponse.json({ content: saved, source: "local-json" });
}

export async function DELETE(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const section = new URL(request.url).searchParams.get("section") as SiteContentSectionKey | null;

  if (isPhpApiEnabled()) {
    if (section && VALID_SECTIONS.includes(section)) {
      const existing = await phpFetch<{ content?: Partial<SiteContent> | null }>("site-content");
      const current = mergeSiteContent(existing.data?.content);
      current[section] = structuredClone(DEFAULT_SITE_CONTENT[section]) as never;
      const res = await phpFetch("site-content", { method: "PUT", body: { section: `${section} (reset)`, content: current } });
      if (!res.ok) return NextResponse.json({ error: res.error || "Reset failed." }, { status: res.status || 500 });
      revalidatePath("/", "layout");
      return NextResponse.json({ content: current, source: "test-db" });
    }
    const res = await phpFetch("site-content", { method: "DELETE" });
    if (!res.ok) return NextResponse.json({ error: res.error || "Reset failed." }, { status: res.status || 500 });
    revalidatePath("/", "layout");
    return NextResponse.json({ content: mergeSiteContent(undefined), source: "test-db" });
  }

  const nextContent = await mutateAdminDb((db) => {
    if (section && VALID_SECTIONS.includes(section)) {
      const current = mergeSiteContent(db.siteContent);
      current[section] = structuredClone(DEFAULT_SITE_CONTENT[section]) as never;
      db.siteContent = current;
      recordAudit(db, {
        actor: actor.name, actorRole: actor.role, category: "record", action: "site_content_reset",
        target: `CMS · ${section}`, detail: `Reset "${section}" text & images to defaults`, source: "Admin CMS",
      });
      return current;
    }
    db.siteContent = undefined;
    return mergeSiteContent(undefined);
  });

  revalidatePath("/", "layout");
  return NextResponse.json({ content: nextContent, source: "local-json" });
}
