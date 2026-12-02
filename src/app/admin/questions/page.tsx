"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Plus, MoreHorizontal } from "lucide-react";
import { getQuestions } from "@/lib/api/admin/admin-questions.api";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

type Answer = { id: string; text: string; isCorrect: boolean };
type Question = {
  id: string;
  text: string;
  examId: string;
  answers: Answer[];
  exam: { id: string; title: string };
};

function ActionDropdown({ id }: { id: string }) {
  const router = useRouter();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex h-7 w-7 items-center justify-center rounded border border-gray-700 bg-gray-800 text-gray-400 hover:text-white">
          <MoreHorizontal size={15} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-32">
        <DropdownMenuItem onClick={() => router.push(`/dashboard/questions/${id}`)}>
          View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/dashboard/questions/${id}/edit`)}>
          Update
        </DropdownMenuItem>
        <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function AdminQuestionsPage() {
  const router = useRouter();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["admin-questions"],
    queryFn: getQuestions,
  });

  const questions = data?.payload.data ?? [];
  const total = data?.payload.total ?? 0;

  return (
    <div className="min-h-screen p-6 text-white">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="mb-1 text-xs text-gray-400">Questions</p>
          <p className="text-sm text-gray-400">
            {isLoading ? "—" : `${questions.length} of ${total}`}
          </p>
        </div>
        <button
          onClick={() => router.push("/dashboard/questions/new")}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          <Plus size={16} />
          Add New Question
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
        {/* Head */}
        <div className="grid grid-cols-[1fr_160px_80px_40px] items-center gap-4 border-b border-gray-800 bg-gray-800 px-4 py-3">
          <span className="text-xs font-semibold uppercase text-gray-400">Question</span>
          <span className="text-xs font-semibold uppercase text-gray-400">Exam</span>
          <span className="text-xs font-semibold uppercase text-gray-400">Answers</span>
          <span />
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="divide-y divide-gray-800">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-[1fr_160px_80px_40px] gap-4 px-4 py-3">
                <div className="h-4 w-64 animate-pulse rounded bg-gray-800" />
                <div className="h-4 w-32 animate-pulse rounded bg-gray-800" />
                <div className="h-4 w-16 animate-pulse rounded bg-gray-800" />
                <div className="h-7 w-7 animate-pulse rounded bg-gray-800" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="flex flex-col items-center gap-3 py-16">
            <p className="text-sm text-red-400">Failed to load questions.</p>
            <button onClick={() => refetch()} className="rounded bg-blue-600 px-4 py-2 text-xs">
              Retry
            </button>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && questions.length === 0 && (
          <div className="flex justify-center py-16 text-sm text-gray-400">
            No questions found.
          </div>
        )}

        {/* Rows */}
        {!isLoading && !isError && questions.length > 0 && (
          <div className="divide-y divide-gray-800">
            {questions.map((q: Question) => (
              <div
                key={q.id}
                className="grid grid-cols-[1fr_160px_80px_40px] items-center gap-4 px-4 py-3 hover:bg-gray-800"
              >
                <p className="truncate text-sm font-medium text-gray-200">{q.text}</p>
                <p className="truncate text-xs text-gray-400">{q.exam.title}</p>
                <p className="text-xs text-gray-400">{q.answers.length} ans</p>
                <ActionDropdown id={q.id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}