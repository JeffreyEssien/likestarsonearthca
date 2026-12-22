import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createDemoClientSeed, createSeedState } from "./seed";
import type { DatabaseState, DbUser, PublicUser } from "./types";

const BUNDLED_DB_FILE = path.join(process.cwd(), "data", "db.json");
const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NETLIFY
);

let activeDataDir = IS_SERVERLESS
  ? path.join(os.tmpdir(), "likestarsonearth-data")
  : path.join(process.cwd(), "data");
let memoryState: DatabaseState | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function getDbFile(): string {
  return path.join(activeDataDir, "db.json");
}

function ensureDemoClientPresent(db: DatabaseState): boolean {
  const demo = createDemoClientSeed();
  if (db.users.some((u) => u.email.toLowerCase() === demo.user.email.toLowerCase())) {
    return false;
  }
  db.users.push(demo.user);
  db.familyMembers.push(...demo.familyMembers);
  db.bookings.push(...demo.bookings);
  db.clubEnrollments.push(...demo.clubEnrollments);
  db.memberships.push(...demo.memberships);
  db.receipts.push(...demo.receipts);
  db.documents.push(...demo.documents);
  db.schemaVersion = Math.max(db.schemaVersion || 1, 2);
  return true;
}

async function persistState(db: DatabaseState): Promise<void> {
  memoryState = db;
  const writeToDir = async (dir: string) => {
    await mkdir(dir, { recursive: true });
    const target = path.join(dir, "db.json");
    const tmpFile = `${target}.${process.pid}.${Date.now()}.tmp`;
    await writeFile(tmpFile, JSON.stringify(db, null, 2), "utf-8");
    await rename(tmpFile, target);
  };

  try {
    await writeToDir(activeDataDir);
  } catch (err) {
    const fallbackDir = path.join(os.tmpdir(), "likestarsonearth-data");
    if (activeDataDir !== fallbackDir) {
      activeDataDir = fallbackDir;
      try {
        await writeToDir(fallbackDir);
        return;
      } catch (fallbackErr) {
        console.warn("[LSOE Store] Falling back to in-memory state:", fallbackErr);
        return;
      }
    }
    console.warn("[LSOE Store] Disk write skipped, using in-memory state:", err);
  }
}

async function loadInitialState(): Promise<DatabaseState> {
  if (memoryState) return memoryState;

  const candidates = Array.from(new Set([getDbFile(), BUNDLED_DB_FILE]));
  for (const file of candidates) {
    try {
      const raw = await readFile(file, "utf-8");
      const parsed = JSON.parse(raw) as DatabaseState;
      const upgraded = ensureDemoClientPresent(parsed);
      memoryState = parsed;
      if (upgraded || file !== getDbFile()) {
        await persistState(parsed);
      }
      return parsed;
    } catch {
      // Try next candidate or seed fresh state
    }
  }

  const seed = createSeedState();
  await persistState(seed);
  return seed;
}

export async function readDb(): Promise<DatabaseState> {
  await writeQueue;
  return loadInitialState();
}

export async function mutateDb<T>(
  mutator: (db: DatabaseState) => T | Promise<T>
): Promise<T> {
  let result!: T;
  const run = async () => {
    const db = await loadInitialState();
    result = await mutator(db);
    await persistState(db);
  };
  writeQueue = writeQueue.then(run, run);
  await writeQueue;
  return result;
}

export function sanitizeUser(user: DbUser): PublicUser {
  const { passwordHash: _ignored, ...safe } = user;
  void _ignored;
  return safe;
}

export function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
