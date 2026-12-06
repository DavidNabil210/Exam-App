import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { CheckCheck, ExternalLink } from "lucide-react";
import { authOptions } from "@/lib/auth/auth-options";
import { deleteQuestionAction, setQuestionImmutableAction } from "@/actions/admin/question.actions";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { DetailField } from "@/components/admin/detail-field";
import { ViewActions } from "@/components/admin/view-actions";
import { getQuestionOr404 } from "../_lib/get-question";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { question } = await getQuestionOr404((await params).id);
  return { title: `${question.text} | Admin` };
}

export default async function QuestionViewPage({ params }: { params: Params }) {
  const { id } = await params;
  const { question } = await getQuestionOr404(id);
  const session = await getServerSession(authOptions);

  const examHref = `/admin/exams/${question.examId}`;
  const examTitle = question.exam?.title ?? "Exam";
  const examLink = (
    <Link href={examHref} className="inline-flex items-center gap-1 underline">
      {examTitle}
      <ExternalLink className="size-3" />
    </Link>
  );

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Exams", href: "/admin/exams" },
          { label: examTitle.length > 20 ? `${examTitle.slice(0, 20)}...` : examTitle, href: examHref },
          { label: "Questions", href: examHref },
          { label: question.text },
        ]}
      />

      <AdminToolbar>
        <div className="min-w-0">
          <h1 className="truncate font-sans font-semibold text-gray-800">{question.text}</h1>
          <p className="text-xs text-gray-400">Exam: {examLink}</p>
        </div>
        <ViewActions
          entity="question"
          immutable={!!question.immutable}
          role={session?.user.role}
          editHref={`/admin/questions/${question.id}/edit`}
          afterDeleteHref={examHref}
          onToggleImmutable={setQuestionImmutableAction.bind(null, question.id)}
          onDelete={deleteQuestionAction.bind(null, question.id)}
        />
      </AdminToolbar>

      <div className="p-4">
        <div className="space-y-4 bg-white p-3">
          <DetailField label="Headline">{question.text}</DetailField>
          <DetailField label="Exam">{examLink}</DetailField>
          <DetailField label="Answers">
            <p className="mb-2">{question.answers.length}</p>
            <ul className="space-y-1">
              {question.answers.map((answer) => (
                <li
                  key={answer.id}
                  className={answer.isCorrect ? "flex items-center gap-1.5 text-green-600" : "text-gray-500"}
                >
                  {answer.isCorrect && <CheckCheck className="size-3.5" aria-label="Correct answer" />}
                  {answer.text}
                </li>
              ))}
            </ul>
          </DetailField>
        </div>
      </div>
    </>
  );
}