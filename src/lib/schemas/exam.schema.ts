import { z } from "zod";

export const examSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(150, "Title is too long"),
  diplomaId: z.string().min(1, "Please choose a diploma"),
  duration: z
    .number({ message: "Duration is required" })
    .int("Duration must be a whole number of minutes")
    .min(1, "Duration must be at least 1 minute")
    .max(600, "Duration can't be more than 600 minutes"),
  description: z.string().trim().max(1000, "Description is too long"),
  image: z.string(), 
});

export type ExamFields = z.infer<typeof examSchema>;