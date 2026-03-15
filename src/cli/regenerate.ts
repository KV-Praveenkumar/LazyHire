import { loadSession, updateSession } from "../storage/sessionStore.js";
import { regenerateQuestion } from "../llm/interviewService.js";

interface RegenerateOptions {
  index: number;
  prompt?: string;
}

export async function handleRegenerate(
  id: string,
  options: RegenerateOptions
): Promise<void> {
  const session = await loadSession(id);
  if (!session) {
    console.error(`Session not found: ${id}`);
    process.exitCode = 1;
    return;
  }

  const idx = options.index;
  const currentQuestion = session.questions[idx];
  if (!currentQuestion) {
    console.error(`Question index out of range: ${idx}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Regenerating question at index ${idx}...`);
  const newQuestion = await regenerateQuestion(
    currentQuestion,
    session.role,
    options.prompt
  );

  session.questions[idx] = {
    ...newQuestion,
    notes: currentQuestion.notes,
  };

  await updateSession(session);

  console.log("New question:");
  console.log(session.questions[idx].question);
  if (session.questions[idx].code) {
    console.log("Code:");
    console.log(session.questions[idx].code);
  }
}

