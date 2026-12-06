import { z } from "zod";
import { egyptPhoneSchema, passwordSchema } from "./auth.schema";

export const profileSchema = z.object({
  firstName: z.string().trim().min(1, "Your first name is required"),
  lastName: z.string().trim().min(1, "Your last name is required"),
  phone: egyptPhoneSchema,
});

export type ProfileFields = z.infer<typeof profileSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Your current password is required"),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "New password must be different from the current one",
    path: ["newPassword"],
  });

export type ChangePasswordFields = z.infer<typeof changePasswordSchema>;