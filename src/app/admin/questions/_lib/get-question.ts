import "server-only";
import { notFound, redirect } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token";
import { getQuestion } from "@/lib/api/admin/questions.admin.api";

export async function getQuestionOr404(id: string) {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  try {
    const question = await getQuestion(token, id);
    return { token, question };
  } catch {
    notFound();
  }
}