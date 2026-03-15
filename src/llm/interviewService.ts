import { generateObject } from "ai";
import { z } from "zod";
import { createLLMClient } from "./openaiClient.js";
import { CandidateInfo, InterviewQuestion } from "../models/interview.js";

export async function extractCandidateInfo(
  resumeText: string,
  role: string
): Promise<CandidateInfo> {
  const prompt = `
You are an expert HR professional. Your task is to extract key information from a candidate's resume for the role of ${role}.

Please analyze the resume and extract the following information:
- A list of technical and soft skills
- A list of relevant work experiences (company, role, duration)
- Education details
- Notable projects
- Key strengths relevant to the role
- Areas that might need further exploration during the interview
- Approximate years of experience (REQUIRED: provide a numeric value, e.g., 5 for 5 years)
- A brief professional summary

IMPORTANT: You must provide a numeric value for years of experience. If it's not explicitly mentioned, make your best estimate based on the work history.

Resume content:
${resumeText}
`;

  const { client, model } = await createLLMClient();

  const response = await generateObject({
    model: client(model, { structuredOutputs: true }),
    schemaName: "candidateInfo",
    schemaDescription:
      "Structured information extracted from a candidate's resume",
    schema: z.object({
      skills: z.array(z.string()),
      experience: z.array(z.string()),
      education: z.array(z.string()),
      projects: z.array(z.string()),
      strengths: z.array(z.string()),
      areasToExplore: z.array(z.string()),
      yearsOfExperience: z.number(),
      summary: z.string(),
    }),
    prompt,
  });

  return response.object;
}

export async function generateInterviewQuestions(
  resumeText: string,
  role: string,
  otherNotes?: string
): Promise<InterviewQuestion[]> {
  const prompt = `
You are an expert technical interviewer. Your task is to generate relevant interview questions based on a candidate's resume and the role they're applying for.

The role the candidate is applying for is ${role}. Attached is the candidate resume for reference.

Try to avoid asking theory based questions like "Can you explain the difference between functional and class components in React", etc.
Instead, have about 10% theory-based questions and 90% practical questions.

For frontend roles (e.g., React):
- Give simple React component code and ask what will happen when the component renders or what will be the output of the code.

For backend roles:
- Ask questions like what will be the output of this code, or what will be the error in this code, etc.

Resume content:
${resumeText}

${otherNotes ? `Additional notes: ${otherNotes}` : ""}
`;

  const { client, model } = await createLLMClient();

  const response = await generateObject({
    model: client(model, { structuredOutputs: true }),
    schemaName: "interviewQuestions",
    schemaDescription:
      "A list of practical interview questions; if the question is code based include code property else leave it empty",
    schema: z.object({
      questions: z.array(
        z.object({
          question: z.string(),
          code: z.string().optional(),
        })
      ),
    }),
    prompt,
  });

  return response.object.questions || [];
}

export async function regenerateQuestion(
  oldQuestion: InterviewQuestion,
  role: string,
  customPrompt?: string
): Promise<InterviewQuestion> {
  const { client, model } = await createLLMClient();

  const prompt = `
You are an expert technical interviewer. Your task is to regenerate or improve an existing interview question.

The role the candidate is applying for is ${role}.

${customPrompt ? `The user has provided this guidance: ${customPrompt}` : ""}

Here is the original question that needs to be regenerated:
${oldQuestion.question}
${oldQuestion.code ? `Code:\n${oldQuestion.code}` : ""}

Please generate a new, improved version of this question that is more relevant, clearer, or more challenging.
If the original question includes code, please provide new code as well.
`;

  const response = await generateObject({
    model: client(model, { structuredOutputs: true }),
    schemaName: "regeneratedQuestion",
    schemaDescription: "A regenerated interview question",
    schema: z.object({
      question: z.string(),
      code: z.string().optional(),
    }),
    prompt,
  });

  return response.object;
}

