import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token";
import { getAllDiplomas } from "@/lib/api/admin/diplomas.admin.api";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ExamForm } from "../_components/exam-form";

export const metadata: Metadata = {
  title: "Create New Exam | Admin",
};

export default async function NewExamPage({
  searchParams,
}: {
  searchParams: Promise<{ diplomaId?: string }>;
}) {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  const [{ diplomaId }, diplomas] = await Promise.all([searchParams, getAllDiplomas(token)]);

  return (
    <>
      <Breadcrumbs items={[{ label: "Exams", href: "/admin/exams" }, { label: "Create New Exam" }]} />
      <ExamForm diplomas={diplomas} defaultDiplomaId={diplomaId} />
    </>
  );
}