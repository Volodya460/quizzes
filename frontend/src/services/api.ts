import axios from "axios";
import type { CreateQuizDto, QuizDetail, QuizListItem } from "@/types/quiz";
import { handleAxiosError } from "@/helpers/handleAxiosErrore";

const BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

export const api = axios.create({
  baseURL: BASE,
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});

export async function getQuizzes(): Promise<QuizListItem[]> {
  try {
    const { data } = await api.get<QuizListItem[]>("/quizzes", {
      headers: { "Cache-Control": "no-cache" },
    });
    return data;
  } catch (error) {
    throw handleAxiosError(error);
  }
}
export async function getQuiz(id: number | string): Promise<QuizDetail> {
  try {
    const { data } = await api.get<QuizDetail>(`/quizzes/${id}`, {
      headers: { "Cache-Control": "no-cache" },
    });
    return data;
  } catch (error) {
    throw handleAxiosError(error);
  }
}

export async function createQuiz(payload: CreateQuizDto): Promise<QuizDetail> {
  try {
    const { data } = await api.post<QuizDetail>("/quizzes", payload);
    return data;
  } catch (error) {
    throw handleAxiosError(error);
  }
}

export async function deleteQuiz(id: number): Promise<void> {
  try {
    await api.delete(`/quizzes/${id}`);
  } catch (error) {
    throw handleAxiosError(error);
  }
}
