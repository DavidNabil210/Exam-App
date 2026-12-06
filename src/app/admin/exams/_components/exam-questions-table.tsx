"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDownWideNarrow, ArrowUpNarrowWide, Plus } from "lucide-react";
import type { AdminQuestion } from "@/lib/types/questions";
import { deleteQuestionAction } from "@/actions/admin/question.actions";
import { RowActions } from "@/components/admin/row-actions";

type ExamQuestionsTableProps = {
  examId: string;
  questions: AdminQuestion[];
  canModify: boolean; 
};

export function ExamQuestionsTable({ examId, questions, canModify }: ExamQuestionsTableProps) {
  const [order, setOrder] = useState<"asc" | "desc" | null>(null);

  const sorted = useMemo(() => {
    if (!order) return questions;
    return [...questions].sort((a, b) =>
      order === "asc" ? a.text.localeCompare(b.text) : b.text.localeCompare(a.text)
    );
  }, [questions, order]);

  return (
    <section className="bg-white">
      <header className="flex items-center justify-between bg-blue-600 px-3 py-2 text-sm text-white">
        <h2 className="font-sans font-medium">Exam Questions</h2>
        {canModify && (
          <Link href={`/admin/questions/new?examId=${examId}`} className="flex items-center gap-1 text-xs hover:underline">
            <Plus className="size-3.5" />
            Add Questions
          </Link>
        )}
      </header>

      <div className="flex items-center justify-between bg-gray-200 px-3 py-1.5 text-xs text-gray-800">
        <span>Title</span>
        <button
          type="button"
          onClick={() => setOrder((o) => (o === "asc" ? "desc" : "asc"))}
          className="flex items-center gap-1 hover:underline"
        >
          Sort
          {order === "desc" ? <ArrowDownWideNarrow className="size-3.5" /> : <ArrowUpNarrowWide className="size-3.5" />}
        </button>
      </div>

      {sorted.length === 0 ? (
        <p className="py-10 text-center text-sm text-gray-400">This exam has no questions yet.</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {sorted.map((question) => (
            <li key={question.id} className="flex items-center justify-between gap-4 px-3 py-2 text-sm hover:bg-gray-50">
              <span className="line-clamp-1" title={question.text}>
                {question.text}
              </span>
              <RowActions
                viewHref={`/admin/questions/${question.id}`}
                editHref={canModify ? `/admin/questions/${question.id}/edit` : undefined}
                onDelete={canModify ? () => deleteQuestionAction(question.id) : undefined}
                deleteTitle="Are you sure you want to delete this question?"
                deletedMessage="The question has been deleted."
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}