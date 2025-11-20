import Link from "next/link";
import { useDeleteQuiz, useQuizzes } from "@/hooks/queries";

export default function QuizzesPage() {
  const { data, isLoading, isError, error } = useQuizzes();
  console.log(data);
  const del = useDeleteQuiz();

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (isError) return <div className="p-6 text-red-600">{error.message}</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Quizzes</h1>
        <Link href="/create" className="px-3 py-2 rounded bg-black text-white">
          Create
        </Link>
      </div>

      <ul className="divide-y">
        {data?.map((q) => (
          <li key={q.id} className="flex items-center justify-between py-3">
            <Link className="hover:underline" href={`/quizzes/${q.id}`}>
              {q.title}{" "}
              <span className="text-sm text-gray-500">
                ({q.questionCount} questions)
              </span>
            </Link>
            <button
              onClick={() => {
                if (confirm("Delete this quiz?")) del.mutate(q.id);
              }}
              className="text-red-600 hover:underline disabled:opacity-50"
              disabled={del.isPending}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
