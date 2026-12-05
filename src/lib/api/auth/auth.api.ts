import "server-only";
import {
  RegisterRequest,
  SendEmailVerificationRequest,
  ConfirmEmailVerificationRequest,
  LoginRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest
} from "@/lib/types/auth"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL

export async function registerUser(data: RegisterRequest) {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  const result = await res.json()

  if (!res.ok) {
    throw new Error(result.message || "Registration failed")
  }

  return result
}

export async function sendEmailVerification(data: SendEmailVerificationRequest) {
  const res = await fetch(`${BASE_URL}/api/auth/send-email-verification`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  const result = await res.json()

  if (!res.ok) {
    throw new Error(result.message || "Send verification failed")
  }

  return result
}

export async function confirmEmailVerification(data: ConfirmEmailVerificationRequest) {
  const res = await fetch(`${BASE_URL}/api/auth/confirm-email-verification`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  const result = await res.json()
  if (!res.ok) {
    throw new Error(result.message || "Verification failed")
  }

  return result
}
export async function loginUser(data: LoginRequest) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),

  })

  const result = await res.json()

  if (!res.ok) {
    throw new Error(result.message || "Login failed")
  }

  return result
}
export async function forgotPassword(data: ForgotPasswordRequest) {
  const res = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  const result = await res.json()

  if (!res.ok) {
    throw new Error(result.message || "Could not send the reset link")
  }

  return result
}

export async function resetPassword(data: ResetPasswordRequest) {
  const res = await fetch(`${BASE_URL}/api/auth/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  const result = await res.json()

  if (!res.ok) {
    throw new Error(result.message || "Could not reset the password")
  }

  return result
}