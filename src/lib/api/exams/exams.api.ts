import "server-only";
import { apiFetch } from "@/lib/api/api-client";
import type { PaginatedResponse } from "@/lib/types/diplomas";
import type { Exam } from "@/lib/types/exams";

export const EXAMS_PAGE_SIZE = 10;

export function getDiplomaExams(token: string, diplomaId: string, page = 1) {
  return apiFetch<PaginatedResponse<Exam>>("/api/exams", {
    token,
    query: { diplomaId, page, limit: EXAMS_PAGE_SIZE },
  });
}