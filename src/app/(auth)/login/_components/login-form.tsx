"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { loginSchema, type LoginFields } from "@/lib/schemas/auth.schema";
import { PasswordInput } from "@/components/shared/password-input";
import { FormError } from "@/components/shared/form-error";
import { cn } from "@/lib/utils";
import { FormSuccess } from "@/components/shared/form-success";
export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [serverError, setServerError] = useState<string>();

  const passwordWasReset = searchParams.get("reset") === "success";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  // Only runs if the fields are valid
  async function onSubmit(values: LoginFields) {
    setServerError(undefined);

    try {
      const res = await signIn("credentials", { ...values, redirect: false });

      if (!res || res.error) {
        setServerError(res?.error || "Something went wrong");
        return;
      }

      const callbackUrl = searchParams.get("callbackUrl");
      const target =
        callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//") ? callbackUrl : "/diplomas";

      router.replace(target);
      router.refresh();
    } catch {
      setServerError("Something went wrong");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="font-mono">
      {passwordWasReset && !serverError && (
        <div className="mb-8">
          <FormSuccess message="Your password has been reset. Please log in." />
        </div>
      )}
      {/* Username */}
      <div className="mb-4">
        <label htmlFor="username" className="auth-label">
          Username
        </label>
        <input
          id="username"
          placeholder="user123"
          autoComplete="username"
          aria-invalid={!!errors.username}
          className={cn("auth-input", errors.username && "auth-input-error")}
          {...register("username")}
        />
        {errors.username && <p className="auth-field-error">{errors.username.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password" className="auth-label">
          Password
        </label>
        <PasswordInput
          id="password"
          placeholder="********"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          className={cn(errors.password && "auth-input-error")}
          {...register("password")}
        />
        {errors.password && <p className="auth-field-error">{errors.password.message}</p>}
      </div>

      <div className="mt-2 mb-8 text-right">
        <Link href="/forgot-password" className="text-sm text-blue-600 hover:underline">
          Forgot your password?
        </Link>
      </div>

      {/* Server error box */}
      <div className="mb-8">
        <FormError message={serverError} />
      </div>

      <button type="submit" disabled={isSubmitting} className="auth-button">
        {isSubmitting ? "Logging in..." : "Login"}
      </button>

      <p className="mt-8 text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-blue-600 hover:underline">
          Create yours
        </Link>
      </p>
    </form>
  );
}