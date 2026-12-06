import { z } from "zod";

const answerSchema = z.object({
  text: z.string().trim().min(1, "Answer can't be empty"),
  isCorrect: z.boolean(),
});

// One question 
export const questionSchema = z.object({
  text: z.string().trim().min(1, "Question headline is required"),
  answers: z
    .array(answerSchema)
    .min(2, "Add at least 2 answers")
    .refine((answers) => answers.filter((a) => a.isCorrect).length === 1, {
      message: "Mark exactly one answer as correct",
    }),
});

// "Create New Question" / "Edit"
export const singleQuestionSchema = questionSchema.extend({
  examId: z.string().min(1, "Please choose an exam"),
});

// Bulk Add Mode
export const bulkQuestionsSchema = z.object({
  examId: z.string().min(1, "Please choose an exam"),
  questions: z.array(questionSchema).min(1, "Add at least one question"),
});

export type AnswerFields = z.infer<typeof answerSchema>;
export type QuestionFields = z.infer<typeof questionSchema>;
export type SingleQuestionFields = z.infer<typeof singleQuestionSchema>;
export type BulkQuestionsFields = z.infer<typeof bulkQuestionsSchema>;