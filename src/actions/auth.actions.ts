"use server";

import {
  confirmEmailVerification,
  registerUser,
  sendEmailVerification,
} from "@/lib/api/auth/auth.api";
import { emailSchema, otpSchema, registerSchema, type RegisterFields } from "@/lib/schemas/auth.schema";
import { getErrorMessage } from "@/lib/helpers/get-error-message";

export type ActionResult = { success: true } | { success: false; message: string };

async function run(apiCall: () => Promise<unknown>): Promise<ActionResult> {
  try {
    await apiCall();
    return { success: true };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function sendEmailVerificationAction(email: string): Promise<ActionResult> {
  const parsed = emailSchema.safeParse(email);
  if (!parsed.success) return { success: false, message: "Please enter a valid email" };

  return run(() => sendEmailVerification({ email: parsed.data }));
}

export async function confirmEmailVerificationAction(
  email: string,
  code: string
): Promise<ActionResult> {
  const parsed = otpSchema.safeParse({ code });
  if (!parsed.success) return { success: false, message: "Please enter the 6-digit code" };

  return run(() => confirmEmailVerification({ email, code: parsed.data.code }));
}

export async function registerAction(values: RegisterFields): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  const data = parsed.data;
  return run(() =>
    registerUser({
      ...data,
      phone: data.phone ? `0${data.phone}` : undefined,
    })
  );
}