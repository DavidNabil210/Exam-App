import "server-only";
import { apiFetch } from "@/lib/api/api-client";
import type {
  Diploma,
  DiplomaListParams,
  DiplomaRequest,
  PaginatedResponse,
} from "@/lib/types/diplomas";

export function getDiplomas(token: string, params: DiplomaListParams) {
  return apiFetch<PaginatedResponse<Diploma>>("/api/diplomas", {
    token,
    query: { limit: 20, ...params },
  });
}

export async function getDiploma(token: string, id: string) {
  const result = await apiFetch<{ diploma: Diploma } | Diploma>(`/api/diplomas/${id}`, { token });
  return "diploma" in result ? result.diploma : result;
}

export function createDiploma(token: string, data: DiplomaRequest) {
  return apiFetch<{ diploma: Diploma }>("/api/diplomas", { token, method: "POST", body: data });
}

export function updateDiploma(token: string, id: string, data: Partial<DiplomaRequest>) {
  return apiFetch<{ diploma: Diploma }>(`/api/diplomas/${id}`, { token, method: "PUT", body: data });
}

export function deleteDiploma(token: string, id: string) {
  return apiFetch<{ message: string }>(`/api/diplomas/${id}`, { token, method: "DELETE" });
}

// SUPER_ADMIN only
export function setDiplomaImmutable(token: string, id: string, immutable: boolean) {
  return apiFetch(`/api/admin/diplomas/${id}/immutable`, {
    token,
    method: "PATCH",
    body: { immutable },
  });
}
//get all diplomas
export async function getAllDiplomas(token: string) {
  const all: { id: string; title: string }[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const { data, metadata } = await getDiplomas(token, { page, limit: 100, sortBy: "title", sortOrder: "asc" });
    all.push(...data.map(({ id, title }) => ({ id, title })));
    totalPages = metadata.totalPages;
    page++;
  } while (page <= totalPages);

  return all;
}