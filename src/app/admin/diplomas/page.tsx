import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Plus } from "lucide-react";
import { authOptions } from "@/lib/auth/auth-options";
import { getAccessToken } from "@/lib/auth/token";
import { getDiplomas } from "@/lib/api/admin/diplomas.admin.api";
import type { DiplomaListParams } from "@/lib/types/diplomas";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { Pagination } from "@/components/admin/pagination";
import { SearchFilters } from "@/components/admin/search-filters";
import { DiplomasTable } from "./_components/diplomas-table";
// import { DiplomasTable } from "./_components/diplomas-table";

export const metadata: Metadata = {
  title: "Diplomas | Admin",
};

type SearchParams = Promise<{
  page?: string;
  search?: string;
  immutable?: string;
  sortBy?: string;
  sortOrder?: string;
}>;

function toListParams(sp: Awaited<SearchParams>): DiplomaListParams {
  return {
    page: Math.max(Number(sp.page) || 1, 1),
    search: sp.search,
    immutable: sp.immutable === "true" ? true : sp.immutable === "false" ? false : undefined,
    sortBy: sp.sortBy === "title" || sp.sortBy === "createdAt" ? sp.sortBy : undefined,
    sortOrder: sp.sortOrder === "asc" || sp.sortOrder === "desc" ? sp.sortOrder : undefined,
  };
}

export default async function AdminDiplomasPage({ searchParams }: { searchParams: SearchParams }) {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  const session = await getServerSession(authOptions);
  const { data: diplomas, metadata } = await getDiplomas(token, toListParams(await searchParams));

  return (
    <>
      <Breadcrumbs items={[{ label: "Diplomas" }]} />

      <AdminToolbar>
        <Pagination metadata={metadata} />
        <Link
          href="/admin/diplomas/new"
          className="flex h-9 items-center gap-2 bg-green-600 px-4 text-sm text-white hover:bg-green-700"
        >
          <Plus className="size-4" />
          Add New Diploma
        </Link>
      </AdminToolbar>

      <div className="space-y-4 p-4">
        <SearchFilters
          selects={[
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
        <DiplomasTable diplomas={diplomas} role={session?.user.role} />
      </div>
    </>
  );
}