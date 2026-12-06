"use client";

import { useState } from "react";
import { ChevronsUpDown, Search, SlidersHorizontal, ChevronsDownUp } from "lucide-react";
import { useQueryParams } from "@/lib/hooks/use-query-params";

export type FilterSelect = {
  name: string; 
  placeholder: string;
  options: { label: string; value: string }[];
};

type SearchFiltersProps = {
  searchPlaceholder?: string;
  selects?: FilterSelect[];
};


export function SearchFilters({ searchPlaceholder = "Search by title", selects = [] }: SearchFiltersProps) {
  const { searchParams, setParams } = useQueryParams();
  const [open, setOpen] = useState(true);

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(selects.map((s) => [s.name, searchParams.get(s.name) ?? ""]))
  );

  function apply(e?: React.FormEvent) {
    e?.preventDefault();
    setParams({ search: search.trim(), ...values });
  }

  function clear() {
    setSearch("");
    const empty = Object.fromEntries(selects.map((s) => [s.name, ""]));
    setValues(empty);
    setParams({ search: undefined, ...empty });
  }

  return (
    <section className="bg-white font-mono">
      <header className="flex items-center justify-between bg-blue-600 px-3 py-2 text-sm text-white">
        <span className="flex items-center gap-2 font-sans font-medium">
          <SlidersHorizontal className="size-4" />
          Search &amp; Filters
        </span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1 text-xs hover:underline"
        >
          {open ? <ChevronsDownUp className="size-3.5" /> : <ChevronsUpDown className="size-3.5" />}
          {open ? "Hide" : "Show"}
        </button>
      </header>

      {open && (
        <form onSubmit={apply} className="space-y-3 p-3">
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-10 w-full border border-gray-200 px-3 pr-9 text-sm outline-none placeholder:text-gray-400 focus:border-blue-600"
            />
            <Search className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-gray-400" />
          </div>

          {selects.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {selects.map((select) => (
                <select
                  key={select.name}
                  value={values[select.name]}
                  onChange={(e) => setValues((v) => ({ ...v, [select.name]: e.target.value }))}
                  className="h-10 border border-gray-200 bg-white px-3 text-sm outline-none focus:border-blue-600 has-[option:checked[value='']]:text-gray-400"
                  aria-label={select.placeholder}
                >
                  <option value="">{select.placeholder}</option>
                  {select.options.map((option) => (
                    <option key={option.value} value={option.value} className="text-gray-800">
                      {option.label}
                    </option>
                  ))}
                </select>
              ))}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button type="button" onClick={clear} className="h-9 px-5 text-sm text-gray-800 hover:bg-gray-50">
              Clear
            </button>
            <button type="submit" className="h-9 bg-gray-200 px-6 text-sm text-gray-800 hover:bg-gray-300">
              Apply
            </button>
          </div>
        </form>
      )}
    </section>
  );
}