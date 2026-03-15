import fs from "node:fs/promises";
import path from "node:path";
import { InterviewData } from "../models/interview.js";
import crypto from "node:crypto";

const SESSIONS_DIR =
  process.env.INTERVIEW_CLI_SESSIONS_DIR ||
  path.join(process.cwd(), "sessions");

async function ensureDir() {
  await fs.mkdir(SESSIONS_DIR, { recursive: true });
}

export async function saveSession(
  data: Omit<InterviewData, "id" | "createdAt" | "updatedAt">
): Promise<InterviewData> {
  await ensureDir();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const session: InterviewData = {
    ...data,
    id,
    createdAt: now,
    updatedAt: now,
  };
  const filePath = path.join(SESSIONS_DIR, `${id}.json`);
  await fs.writeFile(filePath, JSON.stringify(session, null, 2), "utf8");
  return session;
}

export async function updateSession(session: InterviewData): Promise<void> {
  await ensureDir();
  const updated: InterviewData = {
    ...session,
    updatedAt: new Date().toISOString(),
  };
  const filePath = path.join(SESSIONS_DIR, `${session.id}.json`);
  await fs.writeFile(filePath, JSON.stringify(updated, null, 2), "utf8");
}

export async function loadSession(id: string): Promise<InterviewData | null> {
  try {
    const filePath = path.join(SESSIONS_DIR, `${id}.json`);
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content) as InterviewData;
  } catch {
    return null;
  }
}

export interface SessionMeta {
  id: string;
  candidateName: string;
  role: string;
  createdAt: string;
}

export async function listSessions(): Promise<SessionMeta[]> {
  await ensureDir();
  const files = await fs.readdir(SESSIONS_DIR);
  const result: SessionMeta[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;
    const id = file.replace(".json", "");
    const session = await loadSession(id);
    if (!session) continue;
    result.push({
      id: session.id,
      candidateName: session.candidateName,
      role: session.role,
      createdAt: session.createdAt,
    });
  }

  return result;
}

