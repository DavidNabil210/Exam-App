import "server-only";
import { notFound, redirect } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token";
import { getExam, getExamQuestions } from "@/lib/api/admin/exams.admin.api";

export async function getExamWithQuestions(id: string) {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  try {
    const [exam, questions] = await Promise.all([getExam(token, id), getExamQuestions(token, id)]);
    return { token, exam, questions };
  } catch {
    notFound();
  }
}