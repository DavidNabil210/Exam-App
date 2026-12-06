import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { ExternalLink } from "lucide-react";
import { authOptions } from "@/lib/auth/auth-options";
import { isSuperAdmin } from "@/lib/auth/roles";
import { toImageUrl } from "@/lib/helpers/image-url";
import { deleteExamAction, setExamImmutableAction } from "@/actions/admin/exam.actions";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { DetailField } from "@/components/admin/detail-field";
import { ViewActions } from "@/components/admin/view-actions";
import { getExamWithQuestions } from "../_lib/get-exam";
import { ExamQuestionsTable } from "../_components/exam-questions-table";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { exam } = await getExamWithQuestions((await params).id);
  return { title: `${exam.title} | Admin` };
}

export default async function ExamViewPage({ params }: { params: Params }) {
  const { id } = await params;
  const { exam, questions } = await getExamWithQuestions(id);
  const session = await getServerSession(authOptions);
  const role = session?.user.role;

  const diplomaLink = (
    <Link href={`/admin/diplomas/${exam.diplomaId}`} className="inline-flex items-center gap-1 underline">
      {exam.diploma?.title}
      <ExternalLink className="size-3" />
    </Link>
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Exams", href: "/admin/exams" }, { label: exam.title }]} />

      <AdminToolbar>
        <div className="min-w-0">
          <h1 className="truncate font-sans font-semibold text-gray-800">{exam.title}</h1>
          <p className="text-xs text-gray-400">Diploma: {diplomaLink}</p>
        </div>
        <ViewActions
          entity="exam"
          immutable={exam.immutable}
          role={role}
          editHref={`/admin/exams/${exam.id}/edit`}
          afterDeleteHref="/admin/exams"
          onToggleImmutable={setExamImmutableAction.bind(null, exam.id)}
          onDelete={deleteExamAction.bind(null, exam.id)}
        />
      </AdminToolbar>

      <div className="space-y-4 p-4">
        <div className="space-y-4 bg-white p-3">
          <DetailField label="Image">
            {exam.image ? (
              <img src={toImageUrl(exam.image)} alt={exam.title} className="size-44 object-cover" />
            ) : (
              <span className="text-gray-400">No image</span>
            )}
          </DetailField>
          <DetailField label="Title">{exam.title}</DetailField>
          <DetailField label="Description">
            {exam.description || <span className="text-gray-400">No description</span>}
          </DetailField>
          <DetailField label="Diploma">{diplomaLink}</DetailField>
          <DetailField label="Duration">{exam.duration} Minutes</DetailField>
          <DetailField label="No. of Questions">{questions.length}</DetailField>
        </div>

        <ExamQuestionsTable
          examId={exam.id}
          questions={questions}
          canModify={!exam.immutable || isSuperAdmin(role)}
        />
      </div>
    </>
  );
}