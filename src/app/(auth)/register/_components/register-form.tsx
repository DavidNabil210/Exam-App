"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFields } from "@/lib/schemas/auth.schema";
import { PasswordInput } from "@/components/shared/password-input";
import { FormError } from "@/components/shared/form-error";
import { getErrorMessage } from "@/lib/helpers/get-error-message";
import { cn } from "@/lib/utils";
import { PhoneInput } from "@/components/shared/phone-input";
type RegisterFormProps = {
  defaultValues?: RegisterFields;
  error?: string;
  onSubmit: (values: RegisterFields) => Promise<void>;
};

const EMPTY: RegisterFields = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export function RegisterForm({ defaultValues, error, onSubmit }: RegisterFormProps) {
  const [serverError, setServerError] = useState(error);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: defaultValues ?? EMPTY,
  });

  async function submit(values: RegisterFields) {
    setServerError(undefined);
    try {
      await onSubmit(values);
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  }

  const fieldClass = (hasError: boolean) => cn("auth-input", hasError && "auth-input-error");

  return (
    <>
      <h1 className="mb-8 text-3xl font-bold text-gray-800">Create Account</h1>

      <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4 font-mono">
        {/* First name + Last name side by side */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="firstName" className="auth-label">
              First name
            </label>
            <input
              id="firstName"
              placeholder="Ahmed"
              autoComplete="given-name"
              className={fieldClass(!!errors.firstName)}
              {...register("firstName")}
            />
            {errors.firstName && <p className="auth-field-error">{errors.firstName.message}</p>}
          </div>

          <div>
            <label htmlFor="lastName" className="auth-label">
              Last name
            </label>
            <input
              id="lastName"
              placeholder="Abdullah"
              autoComplete="family-name"
              className={fieldClass(!!errors.lastName)}
              {...register("lastName")}
            />
            {errors.lastName && <p className="auth-field-error">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="username" className="auth-label">
            Username
          </label>
          <input
            id="username"
            placeholder="user123"
            autoComplete="username"
            className={fieldClass(!!errors.username)}
            {...register("username")}
          />
          {errors.username && <p className="auth-field-error">{errors.username.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="auth-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="user@example.com"
            autoComplete="email"
            className={fieldClass(!!errors.email)}
            {...register("email")}
          />
          {errors.email && <p className="auth-field-error">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="auth-label">
            Phone
          </label>
          <PhoneInput id="phone" invalid={!!errors.phone} {...register("phone")} />
          {errors.phone && <p className="auth-field-error">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="auth-label">
            Password
          </label>
          <PasswordInput
            id="password"
            placeholder="********"
            autoComplete="new-password"
            className={cn(errors.password && "auth-input-error")}
            {...register("password")}
          />
          {errors.password && <p className="auth-field-error">{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="auth-label">
            Confirm Password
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
          {isSubmitting ? "Sending code..." : "Create Account"}
        </button>

        <p className="pt-4 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </>
  );
}

