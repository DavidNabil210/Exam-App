import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BookOpenCheck } from "lucide-react";
import { getAccessToken } from "@/lib/auth/token";
import { getDiplomaExams } from "@/lib/api/exams/exams.api";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHeader } from "@/components/shared/page-header";
import { ExamsList } from "./_components/exams-list";

export const metadata: Metadata = {
  title: "Exams | Exam App",
};

export default async function ExamsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: diplomaId } = await params;

  const token = await getAccessToken();
  if (!token) redirect("/login");

  const firstPage = await getDiplomaExams(token, diplomaId);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 font-mono">
      <Breadcrumbs items={[{ label: "Home", href: "/diplomas" }, { label: "Exams" }]} />

      <div className="flex flex-1 flex-col gap-6 p-6">
        <PageHeader title="Exams" icon={<BookOpenCheck />} />

        <section className="flex-1 bg-white p-6">
          <ExamsList diplomaId={diplomaId} initialPage={firstPage} />
        </section>
      </div>
    </div>
  );
}