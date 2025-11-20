import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createQuiz, deleteQuiz, getQuiz, getQuizzes } from "@/services/api";
import type { CreateQuizDto, QuizDetail, QuizListItem } from "@/types/quiz";

export function useQuizzes() {
  return useQuery<QuizListItem[], Error>({
    queryKey: ["quizzes"],
    queryFn: getQuizzes,
  });
}

export function useQuiz(id?: number) {
  return useQuery<QuizDetail, Error>({
    queryKey: ["quiz", id],
    queryFn: () => getQuiz(id as number),
    enabled: typeof id === "number" && !Number.isNaN(id),
  });
}

export function useCreateQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateQuizDto) => createQuiz(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["quizzes"] });
    },
  });
}

export function useDeleteQuiz() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteQuiz(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["quizzes"] });
    },
  });
}
