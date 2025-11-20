import { Router, type Request, type Response } from "express";
import { ctrlWrapper } from "../middlewares/ctrlWrapper.js";
import quizController from "../controllers/quizzers.controller.js";
import { validate } from "../middlewares/validator.js";
import { createQuizSchema } from "../types/quiz.validation.js";
const quizRouter: Router = Router();

quizRouter.get("/", ctrlWrapper(quizController.getAll.bind(quizController)));
quizRouter.get(
  "/:id",
  ctrlWrapper(quizController.getById.bind(quizController))
);
quizRouter.post(
  "/",
  validate(createQuizSchema),
  ctrlWrapper(quizController.createQuiz.bind(quizController))
);
quizRouter.delete(
  "/:id",
  ctrlWrapper(quizController.delete.bind(quizController))
);
export default quizRouter;
