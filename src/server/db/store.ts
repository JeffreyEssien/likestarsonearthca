import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { createSeedState } from "./seed";
import type { DatabaseState, DbUser, PublicUser } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDbFile(): Promise<DatabaseState> {
  try {
    const raw = await readFile(DB_FILE, "utf-8");
    return JSON.parse(raw) as DatabaseState;
  } catch {
    await mkdir(DATA_DIR, { recursive: true });
    const seed = createSeedState();
    await writeFile(DB_FILE, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

export async function readDb(): Promise<DatabaseState> {
  await writeQueue;
  return ensureDbFile();
}

export async function mutateDb<T>(
  mutator: (db: DatabaseState) => T | Promise<T>
): Promise<T> {
  let result!: T;
  const run = async () => {
    const db = await ensureDbFile();
    result = await mutator(db);
    await mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
    await writeFile(tmpFile, JSON.stringify(db, null, 2), "utf-8");
    await rename(tmpFile, DB_FILE);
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
