import { NextResponse } from "next/server";
import type { AdminPromoCode } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (isPhpApiEnabled()) {
    const res = await phpFetch<AdminPromoCode[]>("promo-codes");
    if (res.ok && Array.isArray(res.data)) return NextResponse.json({ promos: res.data });
  }
  const db = await readAdminDb();
  return NextResponse.json({ promos: db.promos });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const body = (await request.json()) as {
    code?: string;
    discountType?: "percent" | "fixed";
    discountValue?: number;
    description?: string;
  };
  const code = body.code?.trim().toUpperCase();
  const discountValue = Number(body.discountValue || 0);
  if (!code || discountValue <= 0) {
    return NextResponse.json({ error: "Promo code and discount value are required." }, { status: 400 });
  }

  if (isPhpApiEnabled()) {
    const res = await phpFetch("promo-codes", {
      method: "POST",
      body: { code, discountType: body.discountType || "percent", discountValue, description: body.description || "", active: true },
    });
    if (!res.ok) return NextResponse.json({ error: res.error || "Unable to create promo code." }, { status: res.status || 400 });
    return NextResponse.json(res.data, { status: 201 });
  }

  const created = await mutateAdminDb((db) => {
    if (db.promos.some((p) => p.code.toUpperCase() === code)) return null;
    const promo: AdminPromoCode = {
      id: `prm_${Date.now().toString(36)}`,
      code,
      discountType: body.discountType === "fixed" ? "fixed" : "percent",
      discountValue,
      description: body.description?.trim() || `${discountValue}${body.discountType === "fixed" ? "$ off" : "% off"}`,
      uses: 0,
      active: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    db.promos.unshift(promo);
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "money",
      action: "promo_created",
      target: promo.code,
      detail: `${promo.discountType === "percent" ? `${promo.discountValue}%` : `$${promo.discountValue}`} · ${promo.description}`,
      source: "Admin Portal",
    });
    return promo;
  });

  if (!created) return NextResponse.json({ error: "Promo code already exists." }, { status: 409 });
  return NextResponse.json({ promo: created }, { status: 201 });
}

export async function PUT(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") return NextResponse.json({ error: "Super admin access required." }, { status: 403 });

  const body = (await request.json()) as { id?: string; active?: boolean };
  if (!body.id) return NextResponse.json({ error: "Promo ID required." }, { status: 400 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch(`promo-codes/${encodeURIComponent(body.id)}`, { method: "PUT", body: { active: body.active } });
    if (!res.ok) return NextResponse.json({ error: res.error || "Update failed." }, { status: res.status || 400 });
    return NextResponse.json({ ok: true });
  }

  const updated = await mutateAdminDb((db) => {
    const p = db.promos.find((x) => x.id === body.id);
    if (!p) return null;
    p.active = Boolean(body.active);
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "money",
      action: p.active ? "promo_enabled" : "promo_disabled",
      target: p.code,
      detail: p.active ? "Status → active" : "Status → inactive",
      source: "Admin Portal",
    });
    return p;
  });
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ promo: updated });
}

export async function DELETE(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") return NextResponse.json({ error: "Super admin access required." }, { status: 403 });

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Promo ID required." }, { status: 400 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch(`promo-codes/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok) return NextResponse.json({ error: res.error || "Delete failed." }, { status: res.status || 400 });
    return NextResponse.json({ ok: true });
  }

  await mutateAdminDb((db) => {
    const idx = db.promos.findIndex((x) => x.id === id);
    if (idx !== -1) {
      const [removed] = db.promos.splice(idx, 1);
      recordAudit(db, {
        actor: actor.name,
        actorRole: actor.role,
        category: "money",
        action: "promo_deleted",
        target: removed.code,
        detail: "Promo code removed",
        source: "Admin Portal",
      });
    }
  });
  return NextResponse.json({ ok: true });
}
