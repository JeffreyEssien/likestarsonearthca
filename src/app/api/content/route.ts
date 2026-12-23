import { connection, NextResponse } from "next/server";
import { mergeSiteContent } from "@/lib/siteContentDefaults";
import type { SiteContent } from "@/lib/siteContentTypes";
import { readAdminDb } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  await connection();
  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ content?: Partial<SiteContent> | null }>("site-content", { token: null });
    if (res.ok && res.data) {
      return NextResponse.json(
        { content: mergeSiteContent(res.data.content), source: "test-db" },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }
  }
  const db = await readAdminDb();
  return NextResponse.json(
    { content: mergeSiteContent(db.siteContent), source: "local-json" },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
