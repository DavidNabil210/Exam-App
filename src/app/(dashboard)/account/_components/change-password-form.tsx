"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { changePasswordSchema, type ChangePasswordFields } from "@/lib/schemas/user.schema";
import { changePasswordAction } from "@/actions/user.actions";
import { PasswordInput } from "@/components/shared/password-input";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";

const EMPTY: ChangePasswordFields = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export function ChangePasswordForm() {
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ChangePasswordFields>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: EMPTY,
  });

  useEffect(() => {
    if (isSubmitSuccessful && !serverError) reset(EMPTY);
  }, [isSubmitSuccessful, serverError, reset]);

  async function onSubmit(values: ChangePasswordFields) {
    setServerError(undefined);

    const result = await changePasswordAction(values);

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    toast.success("Your password has been updated."); 
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="pb-4">
        <label htmlFor="currentPassword" className="auth-label">
          Current Password
        </label>
        <PasswordInput
          id="currentPassword"
          placeholder="********"
          autoComplete="current-password"
          className={cn(errors.currentPassword && "auth-input-error")}
          {...register("currentPassword")}
        />
        {errors.currentPassword && (
          <p className="auth-field-error">{errors.currentPassword.message}</p>
        )}
      </div>

      <div>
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

      <div>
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

      <div className="pt-4">
        <FormError message={serverError} />
      </div>

      <button type="submit" disabled={isSubmitting} className="auth-button">
        {isSubmitting ? "Updating..." : "Update Password"}
      </button>
    </form>
  );
}