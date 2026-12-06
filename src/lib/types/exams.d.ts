import type { PaginatedResponse, SortOrder } from "./diplomas";

export type Exam = {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  duration: number; 
  questionsCount: number;
  diplomaId: string;
  diploma: {
    id: string;
    title: string;
  };
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
};

// Student pages 
export type ExamsResponse = {
  status: boolean;
  code: number;
  payload: PaginatedResponse<Exam>;
};

// Query params of GET /api/exams
export interface ExamListParams {
  page?: number;
  limit?: number;
  search?: string;
  diplomaId?: string;
  immutable?: boolean;
  sortBy?: "title" | "createdAt" | "questions";
  sortOrder?: SortOrder;
}

// POST / PUT /api/exams
export interface ExamRequest {
  title: string;
  duration: number;
  diplomaId: string;
  description?: string;
  image?: string;
}