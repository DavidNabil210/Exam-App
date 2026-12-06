import Link from "next/link";
import { Timer } from "lucide-react";
import type { Exam } from "@/lib/types/exams";

export function ExamCard({ exam, diplomaId }: { exam: Exam; diplomaId: string }) {
  const hasQuestions = exam.questionsCount > 0;

  const content = (
    <>
      <div className="min-w-0">
        <h2 className="truncate text-xl font-semibold text-blue-600">{exam.title}</h2>
        <p className="mt-1 text-sm text-gray-500">
          {hasQuestions ? `${exam.questionsCount} Questions` : "No questions yet"}
        </p>
      </div>

    
    </>
  );

  const className = "flex items-center justify-between gap-6 bg-blue-50 px-6 py-5";

  if (!hasQuestions) {
    return <div className={`${className} cursor-not-allowed opacity-60`}>{content}</div>;
  }

  return (
    <Link
      href={`/diplomas/${diplomaId}/exams/${exam.id}`}
      className={`${className} transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-600`}
    >
      {content}
    </Link>
  );
}