import type { Request, Response } from "express";
import QuizService from "../services/quizzes.serice.js";
import { createQuizSchema } from "../types/quiz.validation.js";
import HttpError from "../helpers/httpErrors.js";

export class QuizzersController {
  constructor(private quizService: QuizService) {}

  createQuiz = async (req: Request, res: Response): Promise<void> => {
    const parsed = createQuizSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json(parsed.error.flatten());
      return;
    }
    const created = await this.quizService.create(parsed.data);
    res.status(201).json(created);
  };

  getAll = async (_req: Request, res: Response): Promise<void> => {
    const list = await this.quizService.findAll();
    res.status(200).json(list);
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new HttpError(400, "Invalid id");

    const quiz = await this.quizService.findById(id);
    if (!quiz) throw new HttpError(404, "Not found");

    res.status(200).json(quiz);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new HttpError(400, "Invalid id");

    // по желанию: можно сначала проверить существование
    await this.quizService.delete(id);
    res.status(204).send();
  };
}

const quizController = new QuizzersController(new QuizService());
export default quizController;
