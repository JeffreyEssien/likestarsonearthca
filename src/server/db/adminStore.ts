import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { AdminAuditEntry, AdminDatabaseState, AdminMailLogEntry } from "@/lib/adminTypes";
import { createAdminSeedState } from "./adminSeed";

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NETLIFY
);
let activeDir = IS_SERVERLESS
  ? path.join(os.tmpdir(), "likestarsonearth-data")
  : path.join(process.cwd(), "data");
let memoryAdminState: AdminDatabaseState | null = null;
let adminQueue: Promise<void> = Promise.resolve();

function getAdminFile(): string {
  return path.join(activeDir, "admin-db.json");
}

function hydrateDefaults(parsed: Partial<AdminDatabaseState>): AdminDatabaseState {
  const seed = createAdminSeedState();
  return {
    ...seed,
    ...parsed,
    sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
    promos: Array.isArray(parsed.promos) ? parsed.promos : seed.promos,
    payLinks: Array.isArray(parsed.payLinks) ? parsed.payLinks : [],
    ledger: Array.isArray(parsed.ledger) ? parsed.ledger : [],
    mailLog: Array.isArray(parsed.mailLog) ? parsed.mailLog : [],
    auditLog: Array.isArray(parsed.auditLog) ? parsed.auditLog : [],
    admins: Array.isArray(parsed.admins) && parsed.admins.length > 0 ? parsed.admins : seed.admins,
    invites: Array.isArray(parsed.invites) ? parsed.invites : [],
    campaigns: Array.isArray(parsed.campaigns) ? parsed.campaigns : [],
    unsubscribedEmails: Array.isArray(parsed.unsubscribedEmails) ? parsed.unsubscribedEmails : [],
    settings: parsed.settings || seed.settings,
    siteContent: parsed.siteContent,
    mediaLibrary: Array.isArray(parsed.mediaLibrary) ? parsed.mediaLibrary : [],
  };
}

async function persistAdmin(state: AdminDatabaseState): Promise<void> {
  memoryAdminState = state;
  const writeTo = async (dir: string) => {
    await mkdir(dir, { recursive: true });
    const target = path.join(dir, "admin-db.json");
    const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
    await writeFile(tmp, JSON.stringify(state, null, 2), "utf-8");
    await rename(tmp, target);
  };
  try {
    await writeTo(activeDir);
  } catch {
    const fallback = path.join(os.tmpdir(), "likestarsonearth-data");
    if (activeDir !== fallback) {
      activeDir = fallback;
      try {
        await writeTo(fallback);
      } catch {
        // Retain in-memory state cleanly
      }
    }
  }
}

async function loadAdminState(): Promise<AdminDatabaseState> {
  if (memoryAdminState) return memoryAdminState;
  try {
    const raw = await readFile(getAdminFile(), "utf-8");
    const parsed = hydrateDefaults(JSON.parse(raw) as Partial<AdminDatabaseState>);
    memoryAdminState = parsed;
    return parsed;
  } catch {
    const seed = createAdminSeedState();
    await persistAdmin(seed);
    return seed;
  }
}

export async function readAdminDb(): Promise<AdminDatabaseState> {
  await adminQueue;
  return loadAdminState();
}

export async function mutateAdminDb<T>(
  mutator: (db: AdminDatabaseState) => T | Promise<T>
): Promise<T> {
  let result!: T;
  const run = async () => {
    const db = await loadAdminState();
    result = await mutator(db);
    await persistAdmin(db);
  };
  adminQueue = adminQueue.then(run, run);
  await adminQueue;
  return result;
}

export function recordAudit(
  db: AdminDatabaseState,
  entry: Omit<AdminAuditEntry, "id" | "when">
): AdminAuditEntry {
  const when = new Intl.DateTimeFormat("en-CA", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
  const full: AdminAuditEntry = {
    id: `aud_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    when,
    ...entry,
  };
  db.auditLog.unshift(full);
  db.auditLog = db.auditLog.slice(0, 500);
  return full;
}

export function recordMail(
  db: AdminDatabaseState,
  entry: Omit<AdminMailLogEntry, "id" | "createdAt">
): AdminMailLogEntry {
  const createdAt = new Intl.DateTimeFormat("en-CA", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
  const full: AdminMailLogEntry = {
    id: `ml_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    createdAt,
    ...entry,
  };
  db.mailLog.unshift(full);
  db.mailLog = db.mailLog.slice(0, 250);
  return full;
}
