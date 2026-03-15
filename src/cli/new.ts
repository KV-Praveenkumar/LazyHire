import { processPDF } from "../pdf/pdfParser.js";
import {
  extractCandidateInfo,
  generateInterviewQuestions,
} from "../llm/interviewService.js";
import { saveSession } from "../storage/sessionStore.js";

interface NewOptions {
  resume: string;
  role: string;
  candidate?: string;
  interviewer?: string;
  notes?: string;
}

export async function handleNew(options: NewOptions): Promise<void> {
  const { resume, role, candidate, interviewer, notes } = options;

  if (!process.env.OPENAI_API_KEY && !process.env.AZURE_OPENAI_API_KEY) {
    console.error(
      "Missing OPENAI_API_KEY or AZURE_OPENAI_API_KEY. Please set it in your environment."
    );
    process.exitCode = 1;
    return;
  }

  console.log("Reading resume and extracting text...");
  const text = await processPDF(resume);

  console.log("Contacting LLM to extract candidate info and questions...");
  const [candidateInfo, questions] = await Promise.all([
    extractCandidateInfo(text, role),
    generateInterviewQuestions(text, role, notes),
  ]);

  const session = await saveSession({
    interviewerName: interviewer || "",
    candidateName: candidate || "",
    role,
    otherNotes: notes || "",
    questions,
    selectionStatus: "",
    finalFeedback: "",
    candidateInfo,
  });

  console.log("");
  console.log(`Created session: ${session.id}`);
  console.log(`Candidate: ${session.candidateName || "-"}`);
  console.log(`Role: ${session.role}`);
  console.log("");
  console.log("Top skills:", candidateInfo.skills.slice(0, 10).join(", "));
  console.log("");
  console.log("Sample questions:");
  session.questions.slice(0, 5).forEach((q, i) => {
    console.log(`${i + 1}. ${q.question}`);
  });
}

