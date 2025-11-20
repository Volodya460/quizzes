export type QuestionInput =
  | { type: "BOOLEAN"; prompt: string; booleanAnswer: boolean }
  | { type: "INPUT"; prompt: string; inputAnswer: string }
  | {
      type: "CHECKBOX";
      prompt: string;
      options: { text: string; isCorrect: boolean }[];
    };

export interface CreateQuizDto {
  title: string;
  questions: QuestionInput[];
}
