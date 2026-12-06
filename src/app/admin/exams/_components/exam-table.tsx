import Link from "next/link";
import { Lock } from "lucide-react";
import type { Exam } from "@/lib/types/exams";
import { deleteExamAction } from "@/actions/admin/exam.actions";
import { isSuperAdmin } from "@/lib/auth/roles";
import { toImageUrl } from "@/lib/helpers/image-url";
import { RowActions } from "@/components/admin/row-actions";
import { SortMenu, type SortOption } from "@/components/admin/sort-menu";

const SORT_OPTIONS: SortOption[] = [
  { label: "Title", sortBy: "title", sortOrder: "desc", icon: "text" },
  { label: "Title", sortBy: "title", sortOrder: "asc", icon: "text" },
  { label: "Questions No.", sortBy: "questions", sortOrder: "desc", icon: "text" },
  { label: "Questions No.", sortBy: "questions", sortOrder: "asc", icon: "text" },
  { label: "Newest", sortBy: "createdAt", sortOrder: "desc", icon: "date" },
  { label: "Newest", sortBy: "createdAt", sortOrder: "asc", icon: "date" },
];

export function ExamsTable({ exams, role }: { exams: Exam[]; role?: string }) {
  return (
    <div className="overflow-x-auto bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="w-20 px-3 py-2 font-normal">Image</th>
            <th className="px-3 py-2 font-normal">Title</th>
            <th className="w-48 px-3 py-2 font-normal">Diploma</th>
            <th className="w-36 px-3 py-2 font-normal">No. of Questions</th>
            <th className="w-20 px-3 py-2 text-right font-normal">
              <SortMenu options={SORT_OPTIONS} />
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {exams.length === 0 && (
            <tr>
              <td colSpan={5} className="py-16 text-center text-gray-400">
                No exams found.
              </td>
            </tr>
          )}

          {exams.map((exam) => {
            const canModify = !exam.immutable || isSuperAdmin(role);

            return (
              <tr key={exam.id} className="hover:bg-gray-50">
                <td className="px-3 py-2">
                  {exam.image ? (
                    <img src={toImageUrl(exam.image)} alt="" className="size-12 object-cover" />
                  ) : (
                    <div className="size-12 bg-gray-100" />
                  )}
                </td>
                <td className="px-3 py-2">
                  <span className="flex items-center gap-1.5" title={exam.title}>
                    <span className="line-clamp-1">{exam.title}</span>
                    {exam.immutable && <Lock className="size-3 shrink-0 text-gray-400" aria-label="Immutable" />}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <Link
                    href={`/admin/diplomas/${exam.diplomaId}`}
                    title={exam.diploma?.title}
                    className="line-clamp-1 text-gray-800 hover:text-blue-600 hover:underline"
                  >
                    {exam.diploma?.title}
                  </Link>
                </td>
                <td className="px-3 py-2">{exam.questionsCount}</td>
                <td className="px-3 py-2">
                  <div className="flex justify-end">
                    <RowActions
                      viewHref={`/admin/exams/${exam.id}`}
                      editHref={canModify ? `/admin/exams/${exam.id}/edit` : undefined}
                      onDelete={canModify ? deleteExamAction.bind(null, exam.id) : undefined}
                      deleteTitle="Are you sure you want to delete this exam?"
                      deletedMessage="The exam has been deleted."
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}