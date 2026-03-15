import fs from "node:fs/promises";
import { InterviewData } from "../models/interview.js";

export async function exportToJson(
  session: InterviewData,
  outPath: string
): Promise<void> {
  await fs.writeFile(outPath, JSON.stringify(session, null, 2), "utf8");
}

export async function exportToText(
  session: InterviewData,
  outPath: string
): Promise<void> {
  const lines: string[] = [];
  lines.push(`Interviewer: ${session.interviewerName || "-"}`);
  lines.push(`Candidate: ${session.candidateName || "-"}`);
  lines.push(`Role: ${session.role}`);
  lines.push("");

  if (session.candidateInfo) {
    const info = session.candidateInfo;
    lines.push("=== Candidate Info ===");
    lines.push(`Summary: ${info.summary}`);
    lines.push(`Years of Experience: ${info.yearsOfExperience}`);
    lines.push(`Skills: ${info.skills.join(", ")}`);
    lines.push("");
  }

  lines.push("=== Questions ===");
  session.questions.forEach((q, i) => {
    lines.push(`${i + 1}. ${q.question}`);
    if (q.code) {
      lines.push("Code:");
      lines.push(q.code);
    }
    lines.push("");
  });

  await fs.writeFile(outPath, lines.join("\n"), "utf8");
}

// Simple PDF export via text (can be improved later)
export async function exportToPdf(
  session: InterviewData,
  outPath: string
): Promise<void> {
  // For now, export as text and rely on external tools to convert to real PDF.
  // This keeps implementation simple; can be replaced with a real PDF lib later.
  await exportToText(session, outPath);
}

