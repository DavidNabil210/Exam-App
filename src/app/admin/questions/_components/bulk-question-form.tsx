"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useFieldArray, useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Plus, X } from "lucide-react";
import { bulkQuestionsSchema, type BulkQuestionsFields } from "@/lib/schemas/question.schema";
import { createQuestionsBulkAction } from "@/actions/admin/question.actions";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";
import { AnswersEditor } from "./answers-editor";
import { QuestionToolbar } from "./question-toolbar";

const EMPTY_QUESTION = { text: "", answers: [] };

type BulkQuestionFormProps = {
  exams: { id: string; title: string }[];
  defaultExamId?: string;
  onToggleBulk: () => void;
};


export function BulkQuestionForm({ exams, defaultExamId, onToggleBulk }: BulkQuestionFormProps) {
  const router = useRouter();
  const [active, setActive] = useState(0); 
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BulkQuestionsFields>({
    resolver: zodResolver(bulkQuestionsSchema),
    defaultValues: { examId: defaultExamId ?? "", questions: [EMPTY_QUESTION] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "questions" });

  function addTab() {
    append(EMPTY_QUESTION);
    setActive(fields.length); 
  }

  function removeTab(index: number) {
    if (fields.length === 1) return;
    remove(index);
    setActive((current) => Math.max(0, current >= index ? current - 1 : current));
  }

  async function onSubmit(values: BulkQuestionsFields) {
    setServerError(undefined);
    const result = await createQuestionsBulkAction(values);
    if (!result.success) return setServerError(result.message);

    toast.success(`${result.data} questions have been created.`);
    router.push(`/admin/exams/${values.examId}`);
  }

  function onInvalid(formErrors: FieldErrors<BulkQuestionsFields>) {
    const firstBad = fields.findIndex((_, i) => formErrors.questions?.[i]);
    if (firstBad !== -1) setActive(firstBad);
  }

  const activeErrors = errors.questions?.[active];

  return (
    <>
      <QuestionToolbar formId="bulk-question-form" isSubmitting={isSubmitting} bulkMode onToggleBulk={onToggleBulk} />

      <form id="bulk-question-form" onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="space-y-4 p-4">
        <section className="bg-white">
          <h2 className="bg-blue-600 px-3 py-2 font-sans text-sm font-medium text-white">Exam Info</h2>
          <div className="p-3">
            <label htmlFor="examId" className="auth-label">
              Exam
            </label>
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
            {errors.examId && <p className="auth-field-error">{errors.examId.message}</p>}
          </div>
        </section>

        <section className="bg-white">
          <h2 className="bg-blue-600 px-3 py-2 font-sans text-sm font-medium text-white">Questions</h2>

          {/* Tabs */}
          <div className="flex border-b border-gray-200" role="tablist">
            {fields.map((field, index) => (
              <div key={field.id} className="relative flex-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  onClick={() => setActive(index)}
                  className={cn(
                    "h-9 w-full border-r border-gray-200 text-sm",
                    active === index ? "bg-blue-50 text-blue-600" : "hover:bg-gray-50",
                    errors.questions?.[index] && "text-red-600" 
                  )}
                >
                  Q{index + 1}
                </button>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTab(index)}
                    className="absolute top-0.5 right-1 text-red-600 hover:text-red-700"
                    aria-label={`Remove question ${index + 1}`}
                  >
                    <X className="size-3" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addTab}
              className="flex h-9 w-9 shrink-0 items-center justify-center bg-gray-100 hover:bg-gray-200"
              aria-label="Add question"
            >
              <Plus className="size-4" />
            </button>
          </div>

          {/* The open tab */}
          {fields[active] && (
            <div key={fields[active].id} className="m-3 border border-blue-600 p-3">
              <label htmlFor={`q-${active}`} className="auth-label">
                Question Headline
              </label>
              <input
                id={`q-${active}`}
                className={cn("auth-input mb-4 h-10", activeErrors?.text && "auth-input-error")}
                {...register(`questions.${active}.text`)}
              />
              {activeErrors?.text && <p className="auth-field-error -mt-3 mb-4">{activeErrors.text.message}</p>}

              <Controller
                name={`questions.${active}.answers`}
                control={control}
                render={({ field, fieldState }) => (
                  <AnswersEditor
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message ?? fieldState.error?.root?.message}
                  />
                )}
              />
            </div>
          )}
        </section>

        <FormError message={serverError} />
      </form>
    </>
  );
}