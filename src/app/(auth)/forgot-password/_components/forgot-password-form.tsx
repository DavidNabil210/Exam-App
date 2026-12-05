"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordFields } from "@/lib/schemas/auth.schema";
import { forgotPasswordAction } from "@/actions/auth.actions";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";

type ForgotPasswordFormProps = {
  defaultEmail?: string; 
  onSent: (email: string) => void; 
};

export function ForgotPasswordForm({ defaultEmail = "", onSent }: ForgotPasswordFormProps) {
  const [serverError, setServerError] = useState<string>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFields>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: defaultEmail },
  });

  async function onSubmit({ email }: ForgotPasswordFields) {
    setServerError(undefined);

    const result = await forgotPasswordAction(email);

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    onSent(email);
  }

  return (
    <div className="font-mono">
      <h1 className="mb-2 font-sans text-3xl font-bold text-gray-800">Forgot Password</h1>
      <p className="mb-10 text-sm text-gray-500">
        Don&apos;t worry, we will help you recover your account.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="mb-8">
          <label htmlFor="email" className="auth-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="user@example.com"
            autoComplete="email"
            className={cn("auth-input", errors.email && "auth-input-error")}
            {...register("email")}
          />
          {errors.email && <p className="auth-field-error">{errors.email.message}</p>}
        </div>

        <div className="mb-6">
          <FormError message={serverError} />
        </div>

        <button type="submit" disabled={isSubmitting} className="auth-button flex items-center justify-center gap-2">
          {isSubmitting ? "Sending..." : (
            <>
              Continue <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-blue-600 hover:underline">
          Create yours
        </Link>
      </p>
    </div>
  );
}