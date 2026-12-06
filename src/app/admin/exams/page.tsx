import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Plus } from "lucide-react";
import { authOptions } from "@/lib/auth/auth-options";
import { getAccessToken } from "@/lib/auth/token";
import { getExams } from "@/lib/api/admin/exams.admin.api";
import { getAllDiplomas } from "@/lib/api/admin/diplomas.admin.api";
import type { ExamListParams } from "@/lib/types/exams";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { Pagination } from "@/components/admin/pagination";
import { SearchFilters } from "@/components/admin/search-filters";
import { ExamsTable } from "./_components/exam-table";

export const metadata: Metadata = {
  title: "Exams | Admin",
};

type SearchParams = Promise<{
  page?: string;
  search?: string;
  diplomaId?: string;
  immutable?: string;
  sortBy?: string;
  sortOrder?: string;
}>;

const SORT_BY = ["title", "createdAt", "questions"] as const;

function toListParams(sp: Awaited<SearchParams>): ExamListParams {
  return {
    page: Math.max(Number(sp.page) || 1, 1),
    search: sp.search,
    diplomaId: sp.diplomaId,
    immutable: sp.immutable === "true" ? true : sp.immutable === "false" ? false : undefined,
    sortBy: SORT_BY.find((s) => s === sp.sortBy),
    sortOrder: sp.sortOrder === "asc" || sp.sortOrder === "desc" ? sp.sortOrder : undefined,
  };
}

export default async function AdminExamsPage({ searchParams }: { searchParams: SearchParams }) {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  const session = await getServerSession(authOptions);

  const [{ data: exams, metadata }, diplomas] = await Promise.all([
    getExams(token, toListParams(await searchParams)),
    getAllDiplomas(token),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ label: "Exams" }]} />

      <AdminToolbar>
        <Pagination metadata={metadata} />
        <Link
          href="/admin/exams/new"
          className="flex h-9 items-center gap-2 bg-green-600 px-4 text-sm text-white hover:bg-green-700"
        >
          <Plus className="size-4" />
          Create New Exam
        </Link>
      </AdminToolbar>

      <div className="space-y-4 p-4">
        <SearchFilters
          selects={[
            {
              name: "diplomaId",
              placeholder: "Diploma",
              options: diplomas.map((d) => ({ label: d.title, value: d.id })),
            },
            {
              name: "immutable",
              placeholder: "Immutability",
              options: [
                { label: "Immutable", value: "true" },
                { label: "Mutable", value: "false" },
              ],
            },
          ]}
        />
        <ExamsTable exams={exams} role={session?.user.role} />
      </div>
    </>
  );
}