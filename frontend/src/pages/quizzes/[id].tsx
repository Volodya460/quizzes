import { useRouter } from "next/router";
import { useQuiz } from "@/hooks/queries";

export default function QuizDetailPage() {
  const router = useRouter();
  const id = Number(router.query.id);
  const { data, isLoading, isError, error } = useQuiz(
    Number.isNaN(id) ? undefined : id
  );

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (isError || !data)
    return (
      <div className="p-6 text-red-600">{error?.message || "Not found"}</div>
    );

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{data.title}</h1>
        <button onClick={() => router.push("/quizzes")} className="underline">
          Back
        </button>
      </div>

      <ol className="space-y-4 list-decimal pl-5">
        {data.questions.map((q) => (
          <li key={q.id} className="space-y-2">
            <div className="font-medium">{q.prompt}</div>
            {q.type === "BOOLEAN" && (
              <div className="text-sm text-gray-700">
                Correct: {String(q.booleanAnswer)}
              </div>
            )}
            {q.type === "INPUT" && (
              <div className="text-sm text-gray-700">
                Correct: {q.inputAnswer}
              </div>
            )}
            {q.type === "CHECKBOX" && (
              <ul className="space-y-1">
                {q.options.map((o) => (
                  <li key={o.id} className="flex items-center gap-2">
                    <input type="checkbox" checked={o.isCorrect} readOnly />
                    <span className={o.isCorrect ? "font-semibold" : ""}>
                      {o.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
