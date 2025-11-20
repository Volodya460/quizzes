import "dotenv/config";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import quizRouter from "./routes/quizzes.route.js";
import HttpError from "./helpers/httpErrors.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/quizzes", quizRouter);

app.use((req: Request, res: Response, next: NextFunction) => {
  next(new HttpError(404, `Cannot ${req.method} ${req.originalUrl}`));
});

app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  console.log(err.message);
  res.status(status).json({ message });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
