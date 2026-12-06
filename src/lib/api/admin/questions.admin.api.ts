import "server-only";
import { apiFetch } from "@/lib/api/api-client";
import type { AdminQuestion, QuestionRequest } from "@/lib/types/questions";

export async function getQuestion(token: string, id: string) {
  const result = await apiFetch<{ question: AdminQuestion } | AdminQuestion>(`/api/questions/${id}`, { token });
  return "question" in result ? result.question : result;
}

export function createQuestion(token: string, examId: string, data: QuestionRequest) {
  return apiFetch<{ question: AdminQuestion }>(`/api/questions/exam/${examId}`, {
    token,
    method: "POST",
    body: data,
  });
}

// Bulk Add Mode: many questions in ONE request
export function createQuestionsBulk(token: string, examId: string, questions: QuestionRequest[]) {
  return apiFetch<{ count: number }>(`/api/questions/exam/${examId}/bulk`, {
    token,
    method: "POST",
    body: { questions },
  });
}

export function updateQuestion(token: string, id: string, data: QuestionRequest) {
  return apiFetch<{ question: AdminQuestion }>(`/api/questions/${id}`, {
    token,
    method: "PUT",
    body: data,
  });
}

export function deleteQuestion(token: string, id: string) {
  return apiFetch<{ message: string }>(`/api/questions/${id}`, { token, method: "DELETE" });
}

// SUPER_ADMIN only
export function setQuestionImmutable(token: string, id: string, immutable: boolean) {
  return apiFetch(`/api/admin/questions/${id}/immutable`, {
    token,
    method: "PATCH",
    body: { immutable },
  });
}