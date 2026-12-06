"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginationMetadata } from "@/lib/types/diplomas";
import { useQueryParams } from "@/lib/hooks/use-query-params";

export function Pagination({ metadata }: { metadata: PaginationMetadata }) {
  const { setParams } = useQueryParams();
  const { page, limit, total, totalPages } = metadata;

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const goTo = (newPage: number) => setParams({ page: newPage === 1 ? undefined : newPage });

  return (
    <div className="flex items-center gap-3 font-mono text-sm text-gray-800">
      <span>
        {from} - {to} of {total}
      </span>

      <div className="flex items-center">
        <button
          type="button"
          onClick={() => goTo(page - 1)}
          disabled={page <= 1}
          className="flex size-8 items-center justify-center bg-gray-100 hover:bg-gray-200 disabled:text-gray-300 disabled:hover:bg-gray-100"
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4" />
        </button>
        <span className="px-3 text-gray-400">
          Page {page} of {Math.max(totalPages, 1)}
        </span>
        <button
          type="button"
          onClick={() => goTo(page + 1)}
          disabled={page >= totalPages}
          className="flex size-8 items-center justify-center bg-gray-100 hover:bg-gray-200 disabled:text-gray-300 disabled:hover:bg-gray-100"
          aria-label="Next page"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}