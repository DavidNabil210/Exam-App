"use server";

import { revalidatePath } from "next/cache";
import { getAccessToken } from "@/lib/auth/token";
import {
  createQuestion,
  createQuestionsBulk,
  deleteQuestion,
  setQuestionImmutable,
  updateQuestion,
} from "@/lib/api/admin/questions.admin.api";
import {
  bulkQuestionsSchema,
  singleQuestionSchema,
  type BulkQuestionsFields,
  type QuestionFields,
  type SingleQuestionFields,
} from "@/lib/schemas/question.schema";
import { runAction, type ActionResult } from "@/lib/helpers/run-action";

const NOT_LOGGED_IN = { success: false, message: "Please log in again" } as const;

function revalidateQuestions() {
  revalidatePath("/admin/exams", "layout");
  revalidatePath("/admin/questions", "layout");
}

function toRequest({ text, answers }: QuestionFields) {
  return { text, answers: answers.map(({ text, isCorrect }) => ({ text, isCorrect })) };
}

export async function createQuestionAction(values: SingleQuestionFields): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = singleQuestionSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };

  const result = await runAction(() => createQuestion(token, parsed.data.examId, toRequest(parsed.data)));
  if (result.success) revalidateQuestions();
  return result;
}

export async function createQuestionsBulkAction(
  values: BulkQuestionsFields
): Promise<ActionResult<number>> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = bulkQuestionsSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };

  const result = await runAction(async () => {
    const { count } = await createQuestionsBulk(token, parsed.data.examId, parsed.data.questions.map(toRequest));
    return count ?? parsed.data.questions.length;
  });

  if (result.success) revalidateQuestions();
  return result;
}

export async function updateQuestionAction(
  id: string,
  values: SingleQuestionFields
): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const parsed = singleQuestionSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };

  const result = await runAction(() => updateQuestion(token, id, toRequest(parsed.data)));
  if (result.success) revalidateQuestions();
  return result;
}

export async function deleteQuestionAction(id: string): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const result = await runAction(() => deleteQuestion(token, id));
  if (result.success) revalidateQuestions();
  return result;
}

export async function setQuestionImmutableAction(id: string, immutable: boolean): Promise<ActionResult> {
  const token = await getAccessToken();
  if (!token) return NOT_LOGGED_IN;

  const result = await runAction(() => setQuestionImmutable(token, id, immutable));
  if (result.success) revalidateQuestions();
  return result;
}