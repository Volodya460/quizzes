import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/router";
import { useCreateQuiz } from "@/hooks/queries";
import type { CreateQuizDto, QuestionInput } from "@/types/quiz";

import { FormError } from "@/components/FormErorr";
import { QuestionCard } from "@/components/QuestionCard";
import { CreateFormValues, formSchema } from "@/features/createForm";

export default function CreateQuizPage() {
  const router = useRouter();
  const create = useCreateQuiz();

  const methods = useForm<CreateFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      questions: [
        { type: "BOOLEAN", prompt: "", booleanAnswer: false } as QuestionInput,
      ],
    },
    mode: "onBlur",
  });

  const { control, handleSubmit } = methods;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const onSubmit = (values: CreateFormValues) => {
    const payload: CreateQuizDto = values;
    create.mutate(payload, {
      onSuccess: (res) => router.push(`/quizzes/${res.id}`),
    });
  };

  return (
    <FormProvider {...methods}>
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Create Quiz</h1>
          <button onClick={() => router.push("/quizzes")} className="underline">
            Back
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input
              className="mt-1 w-full border rounded px-3 py-2"
              {...methods.register("title")}
              placeholder="My Quiz"
            />
            <FormError name="title" />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">Questions</h2>
              <button
                type="button"
                className="px-3 py-2 rounded bg-gray-900 text-white"
                onClick={() =>
                  append({
                    type: "BOOLEAN",
                    prompt: "",
                    booleanAnswer: false,
                  } as QuestionInput)
                }
              >
                + Add question
              </button>
            </div>

            {fields.map((f, idx) => (
              <QuestionCard
                key={f.id}
                index={idx}
                onRemove={() => remove(idx)}
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={create.isPending}
            className="px-4 py-2 rounded bg-black text-white disabled:opacity-50"
          >
            {create.isPending ? "Creating…" : "Create quiz"}
          </button>

          {create.isError && (
            <p className="text-sm text-red-600">
              {(create.error as Error).message}
            </p>
          )}
        </form>
      </div>
    </FormProvider>
  );
}
