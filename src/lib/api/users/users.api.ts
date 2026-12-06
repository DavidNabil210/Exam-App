import "server-only";
import type {
  ChangePasswordRequest,
  ProfileResponse,
  UpdateProfileRequest,
} from "@/lib/types/user";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

async function request<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...init.headers,
    },
    cache: "no-store", 
  });

  const result = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return (result.payload ?? result) as T;
}

export function getProfile(token: string) {
  return request<ProfileResponse>("/api/users/profile", token);
}

export function updateProfile(token: string, data: UpdateProfileRequest) {
  return request<ProfileResponse>("/api/users/profile", token, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function changePassword(token: string, data: ChangePasswordRequest) {
  return request<{ message: string }>("/api/users/change-password", token, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteAccount(token: string) {
  return request<{ message: string }>("/api/users/account", token, { method: "DELETE" });
}