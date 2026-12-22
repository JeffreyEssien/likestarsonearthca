import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

// Local email logger — writes transactional messages to data/email-log.json
// (or /tmp on read-only serverless environments). Swap to Resend/SMTP for live email.

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NETLIFY
);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), "likestarsonearth-data")
  : path.join(process.cwd(), "data");
const EMAIL_LOG_FILE = path.join(DATA_DIR, "email-log.json");

export interface LoggedEmail {
  id: string;
  to: string;
  from: string;
  subject: string;
  body: string;
  sentAt: string;
}

export async function sendEmail(params: {
  to: string;
  subject: string;
  body: string;
}): Promise<LoggedEmail> {
  const entry: LoggedEmail = {
    id: `mail_${Date.now().toString(36)}`,
    to: params.to,
    from: process.env.EMAIL_FROM || "hello@likestarsonearth.ca",
    subject: params.subject,
    body: params.body,
    sentAt: new Date().toISOString(),
  };

  try {
    await mkdir(DATA_DIR, { recursive: true });
    let existing: LoggedEmail[] = [];
    try {
      existing = JSON.parse(await readFile(EMAIL_LOG_FILE, "utf-8")) as LoggedEmail[];
    } catch {
      existing = [];
    }
    existing.unshift(entry);
    await writeFile(EMAIL_LOG_FILE, JSON.stringify(existing.slice(0, 200), null, 2), "utf-8");
  } catch (err) {
    console.warn("[LSOE Mailer] Failed to persist email log:", err);
  }

  console.info(`[LSOE Email Log] To: ${entry.to} | Subject: ${entry.subject}`);
  return entry;
}
