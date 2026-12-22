import { NextResponse } from "next/server";
import type { AdminSiteSettings } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ settings?: AdminSiteSettings }>("settings");
    if (res.ok && res.data?.settings) return NextResponse.json({ settings: res.data.settings });
  }
  const db = await readAdminDb();
  return NextResponse.json({ settings: db.settings });
}

export async function PUT(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const body = (await request.json()) as Partial<AdminSiteSettings>;
  if (isPhpApiEnabled()) {
    const res = await phpFetch("settings", { method: "PUT", body });
    if (!res.ok) return NextResponse.json({ error: res.error || "Unable to save settings." }, { status: res.status || 400 });
    return NextResponse.json(res.data);
  }

  const saved = await mutateAdminDb((db) => {
    const prev = { ...db.settings };
    db.settings = {
      hstRate: body.hstRate !== undefined ? Number(body.hstRate) : db.settings.hstRate,
      siblingDiscount: body.siblingDiscount !== undefined ? Number(body.siblingDiscount) : db.settings.siblingDiscount,
      playPrices: {
        "50": body.playPrices?.["50"] !== undefined ? Number(body.playPrices["50"]) : db.settings.playPrices["50"],
        "90": body.playPrices?.["90"] !== undefined ? Number(body.playPrices["90"]) : db.settings.playPrices["90"],
        "120": body.playPrices?.["120"] !== undefined ? Number(body.playPrices["120"]) : db.settings.playPrices["120"],
      },
      clubPrices: {
        ...db.settings.clubPrices,
        ...(body.clubPrices || {}),
      },
      bundlePrice: body.bundlePrice !== undefined ? Number(body.bundlePrice) : db.settings.bundlePrice,
      membershipPrice: body.membershipPrice !== undefined ? Number(body.membershipPrice) : db.settings.membershipPrice,
    };

    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "money",
      action: "settings_changed",
      target: "Website & Pricing CMS",
      detail: `90m: $${prev.playPrices["90"]}→$${db.settings.playPrices["90"]} · Bundle: $${prev.bundlePrice}→$${db.settings.bundlePrice} · HST ${(db.settings.hstRate * 100).toFixed(0)}%`,
      source: "Admin Portal",
    });
    return db.settings;
  });

  return NextResponse.json({ settings: saved });
}
