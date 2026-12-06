"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Updates = Record<string, string | number | undefined | null>;


export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParams(updates: Updates, { resetPage = true } = {}) {
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(updates)) {
      if (value === undefined || value === null || value === "") params.delete(key);
      else params.set(key, String(value));
    }

    // A new search / filter / sort starts again from page 1
    if (resetPage && !("page" in updates)) params.delete("page");

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return { searchParams, setParams };
}