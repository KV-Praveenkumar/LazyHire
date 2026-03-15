import { loadSession } from "../storage/sessionStore.js";

export async function handleShow(id: string): Promise<void> {
  const session = await loadSession(id);

  if (!session) {
    console.error(`Session not found: ${id}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Session: ${session.id}`);
  console.log(`Created: ${session.createdAt}`);
  console.log(`Interviewer: ${session.interviewerName || "-"}`);
  console.log(`Candidate: ${session.candidateName || "-"}`);
  console.log(`Role: ${session.role}`);
  console.log("");

  if (session.candidateInfo) {
    const info = session.candidateInfo;
    console.log("=== Candidate Info ===");
    console.log(`Summary: ${info.summary}`);
    console.log(`Years of Experience: ${info.yearsOfExperience}`);
    console.log(`Skills: ${info.skills.join(", ")}`);
    console.log("");
  }

  console.log("=== Questions ===");
  session.questions.forEach((q, i) => {
    console.log(`${i}. ${q.question}`);
    if (q.code) {
      console.log("Code:");
      console.log(q.code);
    }
    console.log("");
  });
}

