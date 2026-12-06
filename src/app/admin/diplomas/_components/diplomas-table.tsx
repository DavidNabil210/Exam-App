import { Lock } from "lucide-react";
import type { Diploma } from "@/lib/types/diplomas";
import { deleteDiplomaAction } from "@/actions/admin/diploma.actions";
import { isSuperAdmin } from "@/lib/auth/roles";
import { toImageUrl } from "@/lib/helpers/image-url";
import { RowActions } from "@/components/admin/row-actions";
import { SortMenu } from "@/components/admin/sort-menu";

const SORT_OPTIONS = [
  { label: "Title", sortBy: "title", sortOrder: "desc", icon: "text" },
  { label: "Title", sortBy: "title", sortOrder: "asc", icon: "text" },
  { label: "Newest", sortBy: "createdAt", sortOrder: "desc", icon: "date" },
  { label: "Newest", sortBy: "createdAt", sortOrder: "asc", icon: "date" },
] as const;

export function DiplomasTable({ diplomas, role }: { diplomas: Diploma[]; role?: string }) {
  return (
    <div className="overflow-x-auto bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="w-20 px-3 py-2 font-normal">Image</th>
            <th className="w-48 px-3 py-2 font-normal">Title</th>
            <th className="px-3 py-2 font-normal">Description</th>
            <th className="w-20 px-3 py-2 text-right font-normal">
              <SortMenu options={[...SORT_OPTIONS]} />
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {diplomas.length === 0 && (
            <tr>
              <td colSpan={4} className="py-16 text-center text-gray-400">
                No diplomas found.
              </td>
            </tr>
          )}

          {diplomas.map((diploma) => {
            const canModify = !diploma.immutable || isSuperAdmin(role);

            return (
              <tr key={diploma.id} className="hover:bg-gray-50">
                <td className="px-3 py-2">
                  {diploma.image ? (
                    <img src={toImageUrl(diploma.image)} alt="" className="size-12 object-cover" />
                  ) : (
                    <div className="size-12 bg-gray-100" />
                  )}
                </td>
                <td className="px-3 py-2">
                  <span className="flex items-center gap-1.5" title={diploma.title}>
                    <span className="line-clamp-1">{diploma.title}</span>
                    {diploma.immutable && <Lock className="size-3 shrink-0 text-gray-400" aria-label="Immutable" />}
                  </span>
                </td>
                <td className="px-3 py-2 text-xs text-gray-500">
                  <p className="line-clamp-3">{diploma.description}</p>
                </td>
                <td className="px-3 py-2">
                  <div className="flex justify-end">
                    <RowActions
                      viewHref={`/admin/diplomas/${diploma.id}`}
                      editHref={canModify ? `/admin/diplomas/${diploma.id}/edit` : undefined}
                      onDelete={canModify ? deleteDiplomaAction.bind(null, diploma.id) : undefined}
                      deleteTitle="Are you sure you want to delete this diploma?"
                      deletedMessage="The diploma has been deleted."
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