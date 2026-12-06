import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token";
import { getAllExams } from "@/lib/api/admin/exams.admin.api";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { QuestionCreator } from "../_components/question-creator";

export const metadata: Metadata = {
  title: "Create New Question | Admin",
};

export default async function NewQuestionPage({
  searchParams,
}: {
  searchParams: Promise<{ examId?: string }>;
}) {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  const [{ examId }, exams] = await Promise.all([searchParams, getAllExams(token)]);
  const exam = exams.find((e) => e.id === examId);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Exams", href: "/admin/exams" },
          ...(exam ? [{ label: exam.title, href: `/admin/exams/${exam.id}` }] : []),
          { label: "Create New Question" },
        ]}
      />
      <QuestionCreator exams={exams} defaultExamId={examId} />
    </>
  );
}