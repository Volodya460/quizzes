export type QuestionType = "BOOLEAN" | "INPUT" | "CHECKBOX";

export interface BooleanQ {
  type: "BOOLEAN";
  prompt: string;
  booleanAnswer: boolean;
}

export interface InputQ {
  type: "INPUT";
  prompt: string;
  inputAnswer: string;
}

export interface CheckboxOption {
  text: string;
  isCorrect: boolean;
}

export interface CheckboxQ {
  type: "CHECKBOX";
  prompt: string;
  options: CheckboxOption[];
}

export type QuestionInput = BooleanQ | InputQ | CheckboxQ;

export interface CreateQuizDto {
  title: string;
  questions: QuestionInput[];
}

export interface QuizListItem {
  id: number;
  title: string;
  questionCount: number;
}

export interface QuizDetailQuestion {
  id: number;
  type: QuestionType;
  prompt: string;
  inputAnswer?: string | null;
  booleanAnswer?: boolean | null;
  options: { id: number; text: string; isCorrect: boolean }[];
}

export interface QuizDetail {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  questions: QuizDetailQuestion[];
}

export interface CustomError extends Error {
  status: number;
  message: string;
  details?: unknown;
}
