import { z } from "zod";

export const diplomaSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Title is too long"),
  description: z.string().trim().max(1000, "Description is too long"),
  image: z.string(), 
});

export type DiplomaFields = z.infer<typeof diplomaSchema>;