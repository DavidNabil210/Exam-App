import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { isSuperAdmin } from "@/lib/auth/roles";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { getQuestionOr404 } from "../../_lib/get-question";
import { QuestionForm } from "../../_components/question-form";

export const metadata: Metadata = {
  title: "Edit Question | Admin",
};

export default async function EditQuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { question } = await getQuestionOr404(id);
  const session = await getServerSession(authOptions);

  if (question.immutable && !isSuperAdmin(session?.user.role)) {
    redirect(`/admin/questions/${id}`);
  }

  const exam = question.exam ?? { id: question.examId, title: "Exam" };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Exams", href: "/admin/exams" },
          { label: exam.title, href: `/admin/exams/${exam.id}` },
          { label: question.text, href: `/admin/questions/${id}` },
          { label: "Edit" },
        ]}
      />
      {/* Only this exam in the list: the exam can't be changed when editing */}
      <QuestionForm exams={[exam]} question={question} />
    </>
  );
}