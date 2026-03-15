import { listSessions } from "../storage/sessionStore.js";

export async function handleList(): Promise<void> {
  const sessions = await listSessions();

  if (sessions.length === 0) {
    console.log("No sessions found.");
    return;
  }

  console.log("Saved sessions:");
  sessions.forEach((s) => {
    console.log(
      `- ${s.id} | ${s.candidateName || "-"} | ${s.role} | ${s.createdAt}`
    );
  });
}

