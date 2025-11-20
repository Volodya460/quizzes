import { z } from "zod";

const base = z.object({ prompt: z.string().min(1) });

const booleanQ = base.extend({
  type: z.literal("BOOLEAN"),
  booleanAnswer: z.boolean(),
});

const inputQ = base.extend({
  type: z.literal("INPUT"),
  inputAnswer: z.string().min(1),
});

const checkboxQ = base.extend({
  type: z.literal("CHECKBOX"),
  options: z
    .array(
      z.object({
        text: z.string().min(1),
        isCorrect: z.boolean(),
      })
    )
    .min(2, "At least two options required"),
});

export const createQuizSchema = z.object({
  title: z.string().min(1),
  questions: z
    .array(z.discriminatedUnion("type", [booleanQ, inputQ, checkboxQ]))
    .min(1),
});

export type CreateQuizBody = z.infer<typeof createQuizSchema>;
