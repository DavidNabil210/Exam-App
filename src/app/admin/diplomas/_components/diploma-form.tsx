"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Save, X } from "lucide-react";
import { diplomaSchema, type DiplomaFields } from "@/lib/schemas/diploma.schema";
import { createDiplomaAction, updateDiplomaAction } from "@/actions/admin/diploma.actions";
import type { Diploma } from "@/lib/types/diplomas";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { ImageUpload } from "@/components/admin/image-upload";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";

export function DiplomaForm({ diploma }: { diploma?: Diploma }) {
  const router = useRouter();
  const isEdit = !!diploma;
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DiplomaFields>({
    resolver: zodResolver(diplomaSchema),
    defaultValues: {
      title: diploma?.title ?? "",
      description: diploma?.description ?? "",
      image: diploma?.image ?? "",
    },
  });

  async function onSubmit(values: DiplomaFields) {
    setServerError(undefined);

    if (isEdit) {
      const result = await updateDiplomaAction(diploma.id, values);
      if (!result.success) return setServerError(result.message);
      toast.success("The diploma has been updated.");
      router.push(`/admin/diplomas/${diploma.id}`);
    } else {
      const result = await createDiplomaAction(values);
      if (!result.success) return setServerError(result.message);
      toast.success("The diploma has been created.");
      router.push(`/admin/diplomas/${result.data}`);
    }
  }

  return (
    <>
      <AdminToolbar className="justify-end">
        {isEdit && <h1 className="mr-auto font-sans font-semibold text-gray-800">{diploma.title}</h1>}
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
          form="diploma-form"
          disabled={isSubmitting}
          className="flex h-9 items-center gap-2 bg-green-600 px-4 text-sm text-white hover:bg-green-700 disabled:opacity-50"
        >
          <Save className="size-4" />
          {isSubmitting ? "Saving..." : "Save"}
        </button>
      </AdminToolbar>

      <div className="p-4">
        <form id="diploma-form" onSubmit={handleSubmit(onSubmit)} noValidate className="bg-white">
          <h2 className="bg-blue-600 px-3 py-2 font-sans text-sm font-medium text-white">Diploma Information</h2>

          <div className="space-y-4 p-3">
            <div>
              <p className="auth-label">Image</p>
              <Controller
                name="image"
                control={control}
                render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} />}
              />
            </div>

            <div>
              <label htmlFor="title" className="auth-label">
                Title
              </label>
              <input
                id="title"
                className={cn("auth-input h-10", errors.title && "auth-input-error")}
                {...register("title")}
              />
              {errors.title && <p className="auth-field-error">{errors.title.message}</p>}
            </div>

            <div>
              <label htmlFor="description" className="auth-label">
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                className={cn("auth-input h-auto resize-y py-2", errors.description && "auth-input-error")}
                {...register("description")}
              />
              {errors.description && <p className="auth-field-error">{errors.description.message}</p>}
            </div>

            <FormError message={serverError} />
          </div>
        </form>
      </div>
    </>
  );
}