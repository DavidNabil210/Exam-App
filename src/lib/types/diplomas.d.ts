export interface Diploma {
  id: string;
  title: string;
  description: string | null;
  image: string | null;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Every list endpoint returns { data, metadata } (inside "payload")
export interface PaginatedResponse<T> {
  data: T[];
  metadata: PaginationMetadata;
}

// Kept for the student pages that still use the full response shape
export interface DiplomasResponse {
  status: boolean;
  code: number;
  message: string;
  payload: PaginatedResponse<Diploma>;
}

export type SortOrder = "asc" | "desc";

// Query params of GET /api/diplomas
export interface DiplomaListParams {
  page?: number;
  limit?: number;
  search?: string;
  immutable?: boolean;
  sortBy?: "title" | "createdAt";
  sortOrder?: SortOrder;
}

// POST / PUT /api/diplomas
export interface DiplomaRequest {
  title: string;
  description?: string;
  image?: string;
}