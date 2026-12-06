"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { singleQuestionSchema, type SingleQuestionFields } from "@/lib/schemas/question.schema";
import { createQuestionAction, updateQuestionAction } from "@/actions/admin/question.actions";
import type { AdminQuestion } from "@/lib/types/questions";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";
import { AnswersEditor } from "./answers-editor";
import { QuestionToolbar } from "./question-toolbar";

type QuestionFormProps = {
  exams: { id: string; title: string }[];
  defaultExamId?: string;
  question?: AdminQuestion; 
  onToggleBulk?: () => void; 
};

export function QuestionForm({ exams, defaultExamId, question, onToggleBulk }: QuestionFormProps) {
  const router = useRouter();
  const isEdit = !!question;
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SingleQuestionFields>({
    resolver: zodResolver(singleQuestionSchema),
    defaultValues: {
      examId: question?.examId ?? defaultExamId ?? "",
      text: question?.text ?? "",
      answers: question?.answers.map(({ text, isCorrect }) => ({ text, isCorrect })) ?? [],
    },
  });

  async function onSubmit(values: SingleQuestionFields) {
    setServerError(undefined);

    const result = isEdit
      ? await updateQuestionAction(question.id, values)
      : await createQuestionAction(values);

    if (!result.success) return setServerError(result.message);

    toast.success(isEdit ? "The question has been updated." : "The question has been created.");
    router.push(isEdit ? `/admin/questions/${question.id}` : `/admin/exams/${values.examId}`);
  }

  return (
    <>
      <QuestionToolbar formId="question-form" isSubmitting={isSubmitting} onToggleBulk={onToggleBulk} />

      <form id="question-form" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 p-4">
        <section className="bg-white">
          <h2 className="bg-blue-600 px-3 py-2 font-sans text-sm font-medium text-white">Question Information</h2>

          <div className="space-y-4 p-3">
            <div>
              <label htmlFor="examId" className="auth-label">
                Exam
              </label>
              {isEdit ? (
        
                <input
                  id="examId"
                  readOnly
                  value={exams.find((e) => e.id === question.examId)?.title ?? question.exam?.title ?? ""}
                  className="auth-input h-10 cursor-not-allowed bg-gray-50 text-gray-500"
                />
              ) : (
                <select
                  id="examId"
                  className={cn("auth-input h-10 bg-white", errors.examId && "auth-input-error")}
                  {...register("examId")}
                >
                  <option value="">Select exam</option>
                  {exams.map((exam) => (
                    <option key={exam.id} value={exam.id}>
                      {exam.title}
                    </option>
                  ))}
                </select>
              )}
              {errors.examId && <p className="auth-field-error">{errors.examId.message}</p>}
            </div>

            <div>
              <label htmlFor="text" className="auth-label">
                Question Headline
              </label>
              <input id="text" className={cn("auth-input h-10", errors.text && "auth-input-error")} {...register("text")} />
              {errors.text && <p className="auth-field-error">{errors.text.message}</p>}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <h2 className="bg-blue-600 px-3 py-2 font-sans text-sm font-medium text-white">Question Answers</h2>
          <Controller
            name="answers"
            control={control}
            render={({ field, fieldState }) => (
              <AnswersEditor
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message ?? fieldState.error?.root?.message}
              />
            )}
          />
        </section>

        <FormError message={serverError} />
      </form>
    </>
  );
}