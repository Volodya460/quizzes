import { PrismaClient } from "@prisma/client";
import { type CreateQuizDto } from "./../types/quiz.types.js";

export const prisma = new PrismaClient();

export default class QuizService {
  async create(data: CreateQuizDto) {
    return prisma.quiz.create({
      data: {
        title: data.title,
        questions: {
          create: data.questions.map((q) => {
            if (q.type === "BOOLEAN") {
              return {
                type: "BOOLEAN",
                prompt: q.prompt,
                booleanAnswer: q.booleanAnswer,
              };
            }
            if (q.type === "INPUT") {
              return {
                type: "INPUT",
                prompt: q.prompt,
                inputAnswer: q.inputAnswer,
              };
            }

            return {
              type: "CHECKBOX",
              prompt: q.prompt,
              options: {
                create: q.options.map((o) => ({
                  text: o.text,
                  isCorrect: o.isCorrect,
                })),
              },
            };
          }),
        },
      },
      include: { questions: { include: { options: true } } },
    });
  }

  async findAll() {
    const items = await prisma.quiz.findMany({
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { questions: true } } },
    });
    return items.map((q) => ({
      id: q.id,
      title: q.title,
      questionCount: q._count.questions,
    }));
  }

  async findById(id: number) {
    return prisma.quiz.findUnique({
      where: { id },
      include: { questions: { include: { options: true } } },
    });
  }

  async delete(id: number) {
    return prisma.quiz.delete({ where: { id } });
  }
}
