"use server";

import { revalidatePath } from "next/cache";
import { getAccessToken } from "@/lib/auth/token";
import { createExam, deleteExam, setExamImmutable, updateExam } from "@/lib/api/admin/exams.admin.api";
import { examSchema, type ExamFields } from "@/lib/schemas/exam.schema";
import { runAction, type ActionResult } from "@/lib/helpers/run-action";

const NOT_LOGGED_IN = { success: false, message: "Please log in again" } as const;

function toRequest(values: ExamFields) {
  return {
    title: values.title,
    duration: values.duration,
    diplomaId: values.diplomaId,
    ...(values.description && { description: values.description }),
    ...(values.image && { image: values.image }),
  };
}

export async function createExamAction(values: ExamFields): Promise<ActionResult<string>> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = examSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };

  const result = await runAction(async () => {
    const { exam } = await createExam(token, toRequest(parsed.data));
    return exam.id;
  });

  if (result.success) revalidatePath("/admin/exams");
  return result;
}

export async function updateExamAction(id: string, values: ExamFields): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = examSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };

  const result = await runAction(() =>
    updateExam(token, id, { ...toRequest(parsed.data), description: parsed.data.description })
  );

  if (result.success) revalidatePath("/admin/exams", "layout");
  return result;
}

export async function deleteExamAction(id: string): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const result = await runAction(() => deleteExam(token, id));
  if (result.success) revalidatePath("/admin/exams");
  return result;
}

export async function setExamImmutableAction(id: string, immutable: boolean): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const result = await runAction(() => setExamImmutable(token, id, immutable));
  if (result.success) revalidatePath("/admin/exams", "layout");
  return result;
}