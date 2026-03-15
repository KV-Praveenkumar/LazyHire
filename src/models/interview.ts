export interface InterviewQuestion {
  question: string;
  code?: string;
  notes?: string;
}

export interface CandidateInfo {
  skills: string[];
  experience: string[];
  education: string[];
  projects: string[];
  strengths: string[];
  areasToExplore: string[];
  yearsOfExperience: number;
  summary: string;
}

export type SelectionStatus = "Selected" | "Rejected" | "";

export interface InterviewData {
  id: string;
  createdAt: string;
  updatedAt: string;
  interviewerName: string;
  candidateName: string;
  role: string;
  otherNotes: string;
  questions: InterviewQuestion[];
  selectionStatus: SelectionStatus;
  finalFeedback: string;
  candidateInfo?: CandidateInfo;
}

