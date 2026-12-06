import "server-only";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

type QueryValue = string | number | boolean | undefined | null;

type ApiOptions = {
  token?: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown; // sent as JSON
  query?: Record<string, QueryValue>; 
};


export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const { token, method = "GET", body, query } = options;

  const url = new URL(`${BASE_URL}${path}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store", 
  });

  const result = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return (result.payload ?? result) as T;
}