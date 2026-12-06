"use client";

import { useEffect, useMemo, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import type { PaginatedResponse } from "@/lib/types/diplomas";
import type { Exam } from "@/lib/types/exams";
import { ExamCard } from "./exam-card";

async function fetchExams(diplomaId: string, page: number): Promise<PaginatedResponse<Exam>> {
  const res = await fetch(`/api/exams?diplomaId=${diplomaId}&page=${page}&limit=10`);
  if (!res.ok) throw new Error("Could not load more exams");
  const body = await res.json();
  return body.payload ?? body;
}

type ExamsListProps = {
  diplomaId: string;
  initialPage: PaginatedResponse<Exam>; 
};


export function ExamsList({ diplomaId, initialPage }: ExamsListProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isError } = useInfiniteQuery({
    queryKey: ["exams", diplomaId],
    queryFn: ({ pageParam }) => fetchExams(diplomaId, pageParam),
    initialPageParam: 1,
    getNextPageParam: ({ metadata }) => (metadata.page < metadata.totalPages ? metadata.page + 1 : undefined),
    initialData: { pages: [initialPage], pageParams: [1] },
    staleTime: 60 * 1000,
  });

  const exams = useMemo(() => data.pages.flatMap((page) => page.data), [data]);

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasNextPage) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isFetchingNextPage) fetchNextPage();
    });
    observer.observe(sentinel);

    return () => observer.disconnect(); 
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (exams.length === 0) {
    return <p className="py-16 text-center text-gray-500">This diploma has no exams yet.</p>;
  }

  return (
    <div className="space-y-4">
      {exams.map((exam) => (
        <ExamCard key={exam.id} exam={exam} diplomaId={diplomaId} />
      ))}

      <div ref={sentinelRef} className="flex justify-center py-4 text-gray-500">
        {isError ? (
          <button type="button" onClick={() => fetchNextPage()} className="text-blue-600 hover:underline">
            Couldn&apos;t load more. Try again
          </button>
        ) : isFetchingNextPage ? (
          <LoaderCircle className="size-5 animate-spin" aria-label="Loading more exams" />
        ) : hasNextPage ? (
          <span>Scroll to view more</span>
        ) : (
          <span>End of list</span>
        )}
      </div>
    </div>
  );
}