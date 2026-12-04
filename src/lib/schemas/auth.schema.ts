import { z } from "zod";



export const loginSchema = z.object({
  username: z.string().trim().min(1, "Your username is required"),
  password: z.string().min(1, "Your password is required"),
});

export type LoginFields = z.infer<typeof loginSchema>;