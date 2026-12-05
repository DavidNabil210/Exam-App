"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { otpSchema, type OtpFields } from "@/lib/schemas/auth.schema";
import { FormError } from "@/components/shared/form-error";
import { getErrorMessage } from "@/lib/helpers/get-error-message";
import { OtpInput } from "./otp-input";

const RESEND_SECONDS = 60;

type VerifyOtpProps = {
  email: string;
  onBack: () => void; // back arrow + "Edit" → return to the form
  onVerify: (code: string) => Promise<void>;
  onResend: () => Promise<void>;
};

export function VerifyOtp({ email, onBack, onVerify, onResend }: VerifyOtpProps) {
  const [serverError, setServerError] = useState<string>();
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [resending, setResending] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpFields>({
    resolver: zodResolver(otpSchema),
    defaultValues: { code: "" },
  });

  // Countdown: runs once per second until it reaches 0
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer); // cleanup if the component unmounts
  }, [secondsLeft]);

  async function submit({ code }: OtpFields) {
    setServerError(undefined);
    try {
      await onVerify(code);
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  }

  async function resend() {
    setServerError(undefined);
    setResending(true);
    try {
      await onResend();
      setSecondsLeft(RESEND_SECONDS); // restart the countdown
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="font-mono">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 flex size-8 items-center justify-center border border-gray-200 text-gray-800 hover:bg-gray-50"
        aria-label="Back"
      >
        <ArrowLeft className="size-4" />
      </button>

      <h1 className="mb-2 font-sans text-3xl font-bold text-gray-800">Verify OTP</h1>
      <p className="mb-8 text-sm text-gray-500">
        Please enter the 6-digits code we have sent to:{" "}
        <span className="text-gray-800">{email}</span>.{" "}
        <button type="button" onClick={onBack} className="text-blue-600 underline">
          Edit
        </button>
      </p>

      <form onSubmit={handleSubmit(submit)} noValidate>
        {/* OtpInput is not a normal <input>, so we connect it to RHF with Controller */}
        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <OtpInput
              value={field.value}
              onChange={field.onChange}
              invalid={!!errors.code}
              disabled={isSubmitting}
            />
          )}
        />
        {errors.code && <p className="auth-field-error text-center">{errors.code.message}</p>}

        <p className="mt-6 mb-8 text-center text-sm text-gray-500">
          {secondsLeft > 0 ? (
            <>You can request another code in: {secondsLeft}s</>
          ) : (
            <>
              Didn&apos;t receive the code?{" "}
              <button
                type="button"
                onClick={resend}
                disabled={resending}
                className="text-blue-600 hover:underline disabled:opacity-50"
              >
                {resending ? "Sending..." : "Resend"}
              </button>
            </>
          )}
        </p>

        <div className="mb-6">
          <FormError message={serverError} />
        </div>

        <button type="submit" disabled={isSubmitting} className="auth-button">
          {isSubmitting ? "Verifying..." : "Verify Code"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}