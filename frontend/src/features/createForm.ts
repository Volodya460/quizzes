import { z } from "zod";

export const checkboxOptionSchema = z.object({
  text: z.string().min(1, "Required"),
  isCorrect: z.boolean(),
});

export const questionSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("BOOLEAN"),
    prompt: z.string().min(1),
    booleanAnswer: z.boolean(),
  }),
  z.object({
    type: z.literal("INPUT"),
    prompt: z.string().min(1),
    inputAnswer: z.string().min(1),
  }),
  z.object({
    type: z.literal("CHECKBOX"),
    prompt: z.string().min(1),
    options: z.array(checkboxOptionSchema).min(2, "At least 2 options"),
  }),
]);

export const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  questions: z.array(questionSchema).min(1, "Add at least one question"),
});

export type CreateFormValues = z.infer<typeof formSchema>;
