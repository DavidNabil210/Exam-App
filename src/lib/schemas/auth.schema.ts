import { z } from "zod";



// Used in register, reset password and change password
export const passwordSchema = z
  .string()
  .min(1, "Your password is required")
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/\d/, "Password must contain a number")
  .regex(/[^A-Za-z0-9]/, "Password must contain a special character");

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Your email is required")
  .email("Please enter a valid email");

// Egyptian mobile
export const egyptPhoneSchema = z
  .string()
  .trim()
  .regex(/^1[0125]\d{8}$/, "Please enter a valid Egyptian number (e.g. 1012345678)")
  .or(z.literal(""));

/* ---------- Login ---------- */

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Your username is required"),
  password: z.string().min(1, "Your password is required"),
});

export type LoginFields = z.infer<typeof loginSchema>;

/* ---------- Register ---------- */

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, "Your first name is required"),
    lastName: z.string().trim().min(1, "Your last name is required"),
    username: z
      .string()
      .trim()
      .min(1, "Your username is required")
      .min(3, "Username must be at least 3 characters"),
    email: emailSchema,
    phone: egyptPhoneSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFields = z.infer<typeof registerSchema>;

/* ---------- OTP ---------- */

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Please enter the 6-digit code"),
});

export type OtpFields = z.infer<typeof otpSchema>;


/* ---------- Forgot / Reset password ---------- */

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgotPasswordFields = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ResetPasswordFields = z.infer<typeof resetPasswordSchema>;