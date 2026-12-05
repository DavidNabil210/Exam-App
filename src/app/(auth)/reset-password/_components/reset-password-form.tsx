"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, type ResetPasswordFields } from "@/lib/schemas/auth.schema";
import { resetPasswordAction } from "@/actions/auth.actions";
import { PasswordInput } from "@/components/shared/password-input";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFields>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  async function onSubmit(values: ResetPasswordFields) {
    setServerError(undefined);

    const result = await resetPasswordAction(token, values);

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    router.replace("/login?reset=success");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="font-mono">
      <div className="mb-4">
        <label htmlFor="newPassword" className="auth-label">
          New Password
        </label>
        <PasswordInput
          id="newPassword"
          placeholder="********"
          autoComplete="new-password"
          className={cn(errors.newPassword && "auth-input-error")}
          {...register("newPassword")}
        />
        {errors.newPassword && <p className="auth-field-error">{errors.newPassword.message}</p>}
      </div>

      <div className="mb-8">
        <label htmlFor="confirmPassword" className="auth-label">
          Confirm New Password
        </label>
        <PasswordInput
          id="confirmPassword"
          placeholder="********"
          autoComplete="new-password"
          className={cn(errors.confirmPassword && "auth-input-error")}
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className="auth-field-error">{errors.confirmPassword.message}</p>
        )}
      </div>

      <div className="mb-6">
        <FormError message={serverError} />
      </div>

      <button type="submit" disabled={isSubmitting} className="auth-button">
        {isSubmitting ? "Resetting..." : "Reset Password"}
      </button>
    </form>
  );
}