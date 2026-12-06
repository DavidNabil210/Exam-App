"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ExternalLink, Save, X } from "lucide-react";
import { examSchema, type ExamFields } from "@/lib/schemas/exam.schema";
import { createExamAction, updateExamAction } from "@/actions/admin/exam.actions";
import type { Exam } from "@/lib/types/exams";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { ImageUpload } from "@/components/admin/image-upload";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";

type ExamFormProps = {
  exam?: Exam; 
  diplomas: { id: string; title: string }[]; 
  defaultDiplomaId?: string; 
  children?: React.ReactNode; 
};

export function ExamForm({ exam, diplomas, defaultDiplomaId, children }: ExamFormProps) {
  const router = useRouter();
  const isEdit = !!exam;
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ExamFields>({
    resolver: zodResolver(examSchema),
    defaultValues: {
      title: exam?.title ?? "",
      diplomaId: exam?.diplomaId ?? defaultDiplomaId ?? "",
      duration: exam?.duration,
      description: exam?.description ?? "",
      image: exam?.image ?? "",
    },
  });

  async function onSubmit(values: ExamFields) {
    setServerError(undefined);

    if (isEdit) {
      const result = await updateExamAction(exam.id, values);
      if (!result.success) return setServerError(result.message);
      toast.success("The exam has been updated.");
      router.push(`/admin/exams/${exam.id}`);
    } else {
      const result = await createExamAction(values);
      if (!result.success) return setServerError(result.message);
      toast.success("The exam has been created.");
      router.push(`/admin/exams/${result.data}`);
    }
  }

  const fieldClass = (hasError: boolean) => cn("auth-input h-10", hasError && "auth-input-error");

  return (
    <>
      <AdminToolbar className={isEdit ? undefined : "justify-end"}>
        {isEdit && (
          <div className="min-w-0">
            <h1 className="truncate font-sans font-semibold text-gray-800">{exam.title}</h1>
            <p className="text-xs text-gray-400">
              Diploma:{" "}
              <Link href={`/admin/diplomas/${exam.diplomaId}`} className="inline-flex items-center gap-1 underline">
                {exam.diploma?.title}
                <ExternalLink className="size-3" />
              </Link>
            </p>
          </div>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex h-9 items-center gap-2 bg-gray-200 px-4 text-sm text-gray-800 hover:bg-gray-300"
          >
            <X className="size-4" />
            Cancel
          </button>
          <button
            type="submit"
            form="exam-form"
            disabled={isSubmitting}
            className="flex h-9 items-center gap-2 bg-green-600 px-4 text-sm text-white hover:bg-green-700 disabled:opacity-50"
          >
            <Save className="size-4" />
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </AdminToolbar>

      <div className="space-y-4 p-4">
        <form id="exam-form" onSubmit={handleSubmit(onSubmit)} noValidate className="bg-white">
          <h2 className="bg-blue-600 px-3 py-2 font-sans text-sm font-medium text-white">Exam Information</h2>

          <div className="grid grid-cols-2 gap-x-3 gap-y-4 p-3">
            <div>
              <label htmlFor="title" className="auth-label">
                Title
              </label>
              <input id="title" className={fieldClass(!!errors.title)} {...register("title")} />
              {errors.title && <p className="auth-field-error">{errors.title.message}</p>}
            </div>

            <div>
              <label htmlFor="diplomaId" className="auth-label">
                Diploma
              </label>
              <select id="diplomaId" className={cn(fieldClass(!!errors.diplomaId), "bg-white")} {...register("diplomaId")}>
                <option value="">Choose a diploma</option>
                {diplomas.map((diploma) => (
                  <option key={diploma.id} value={diploma.id}>
                    {diploma.title}
                  </option>
                ))}
              </select>
              {errors.diplomaId && <p className="auth-field-error">{errors.diplomaId.message}</p>}
            </div>

            <div>
              <p className="auth-label">Image</p>
              <Controller
                name="image"
                control={control}
                render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} />}
              />
            </div>

            <div className="row-span-2">
              <label htmlFor="description" className="auth-label">
                Description
              </label>
              <textarea
                id="description"
                rows={5}
                className={cn("auth-input h-auto resize-y py-2", errors.description && "auth-input-error")}
                {...register("description")}
              />
              {errors.description && <p className="auth-field-error">{errors.description.message}</p>}
            </div>

            <div>
              <label htmlFor="duration" className="auth-label">
                Duration (min)
              </label>
              <input
                id="duration"
                type="number"
                min={1}
                className={fieldClass(!!errors.duration)}
                {...register("duration", { valueAsNumber: true })}
              />
              {errors.duration && <p className="auth-field-error">{errors.duration.message}</p>}
            </div>

            {serverError && (
              <div className="col-span-2">
                <FormError message={serverError} />
              </div>
            )}
          </div>
        </form>

        {children}
      </div>
    </>
  );
}