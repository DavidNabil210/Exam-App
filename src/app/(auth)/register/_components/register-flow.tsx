"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  confirmEmailVerificationAction,
  registerAction,
  sendEmailVerificationAction,

} from "@/actions/auth.actions";
import type { ActionResult } from "@/lib/helpers/run-action";
import type { RegisterFields } from "@/lib/schemas/auth.schema";
import { RegisterForm } from "./register-form";
import { VerifyOtp } from "./verify-otp";

type Step = "form" | "otp";

function unwrap(result: ActionResult) {
  if (!result.success) throw new Error(result.message);
}


export function RegisterFlow() {
  const router = useRouter();

  const [step, setStep] = useState<Step>("form");
  const [values, setValues] = useState<RegisterFields>(); 
  const [formError, setFormError] = useState<string>();

  const [verifiedEmail, setVerifiedEmail] = useState<string>();

  async function createAccount(data: RegisterFields) {
    const result = await registerAction(data);

    if (!result.success) {
      setFormError(result.message);
      setStep("form");
      return;
    }

    const res = await signIn("credentials", {
      username: data.username,
      password: data.password,
      redirect: false,
    });

    router.replace(res?.error ? "/login" : "/diplomas");
    router.refresh();
  }

  async function handleFormSubmit(data: RegisterFields) {
    setValues(data);
    setFormError(undefined);

    if (data.email === verifiedEmail) {
      await createAccount(data);
      return;
    }

    unwrap(await sendEmailVerificationAction(data.email)); 
    setStep("otp");
  }

  async function handleVerify(code: string) {
    if (!values) return;
    unwrap(await confirmEmailVerificationAction(values.email, code)); 
    setVerifiedEmail(values.email);
    await createAccount(values);
  }

  async function handleResend() {
    if (!values) return;
    unwrap(await sendEmailVerificationAction(values.email));
  }

  if (step === "otp" && values) {
    return (
      <VerifyOtp
        email={values.email}
        onBack={() => setStep("form")}
        onVerify={handleVerify}
        onResend={handleResend}
      />
    );
  }

  return (
    <RegisterForm
      key={`${formError}-${values?.email}`}
      defaultValues={values}
      error={formError}
      onSubmit={handleFormSubmit}
    />
  );
}