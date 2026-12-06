import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { isSuperAdmin } from "@/lib/auth/roles";
import { getAllDiplomas } from "@/lib/api/admin/diplomas.admin.api";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { getExamWithQuestions } from "../../_lib/get-exam";
import { ExamForm } from "../../_components/exam-form";
import { ExamQuestionsTable } from "../../_components/exam-questions-table";

export const metadata: Metadata = {
  title: "Edit Exam | Admin",
};

export default async function EditExamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { token, exam, questions } = await getExamWithQuestions(id);
  const session = await getServerSession(authOptions);

  if (exam.immutable && !isSuperAdmin(session?.user.role)) {
    redirect(`/admin/exams/${id}`);
  }

  const diplomas = await getAllDiplomas(token);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Exams", href: "/admin/exams" },
          { label: exam.title, href: `/admin/exams/${id}` },
          { label: "Edit" },
        ]}
      />
      <ExamForm exam={exam} diplomas={diplomas}>
        <ExamQuestionsTable examId={exam.id} questions={questions} canModify />
      </ExamForm>
    </>
  );
}