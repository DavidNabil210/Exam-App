import "server-only";
import { apiFetch } from "@/lib/api/api-client";
import type { PaginatedResponse } from "@/lib/types/diplomas";
import type { Exam, ExamListParams, ExamRequest } from "@/lib/types/exams";
import type { AdminQuestion } from "@/lib/types/questions";

export function getExams(token: string, params: ExamListParams) {
  return apiFetch<PaginatedResponse<Exam>>("/api/exams", {
    token,
    query: { limit: 20, ...params },
  });
}

export async function getExam(token: string, id: string) {
  const result = await apiFetch<{ exam: Exam } | Exam>(`/api/exams/${id}`, { token });
  return "exam" in result ? result.exam : result;
}

export function createExam(token: string, data: ExamRequest) {
  return apiFetch<{ exam: Exam }>("/api/exams", { token, method: "POST", body: data });
}

export function updateExam(token: string, id: string, data: Partial<ExamRequest>) {
  return apiFetch<{ exam: Exam }>(`/api/exams/${id}`, { token, method: "PUT", body: data });
}

export function deleteExam(token: string, id: string) {
  return apiFetch<{ message: string }>(`/api/exams/${id}`, { token, method: "DELETE" });
}

// SUPER_ADMIN only
export function setExamImmutable(token: string, id: string, immutable: boolean) {
  return apiFetch(`/api/admin/exams/${id}/immutable`, {
    token,
    method: "PATCH",
    body: { immutable },
  });
}

// The questions table on the exam view and edit pages
export async function getExamQuestions(token: string, examId: string) {
  const result = await apiFetch<{ questions: AdminQuestion[] } | AdminQuestion[]>(
    `/api/questions/exam/${examId}`,
    { token }
  );
  return Array.isArray(result) ? result : result.questions;
}

// For the Exam dropdown of the question form: every exam, only id + title
export async function getAllExams(token: string) {
  const all: { id: string; title: string }[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const { data, metadata } = await getExams(token, { page, limit: 100, sortBy: "title", sortOrder: "asc" });
    all.push(...data.map(({ id, title }) => ({ id, title })));
    totalPages = metadata.totalPages;
    page++;
  } while (page <= totalPages);

  return all;
}