"use client";

import { ArrowDownWideNarrow, ArrowUpNarrowWide, CalendarArrowDown, CalendarArrowUp, ListFilter } from "lucide-react";
import { useQueryParams } from "@/lib/hooks/use-query-params";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export type SortOption = {
  label: string; 
  sortBy: string; 
  sortOrder: "asc" | "desc";
  icon?: "text" | "date";
};

export function SortMenu({ options }: { options: SortOption[] }) {
  const { searchParams, setParams } = useQueryParams();
  const currentBy = searchParams.get("sortBy");
  const currentOrder = searchParams.get("sortOrder");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1 text-white hover:underline">
        Sort
        <ListFilter className="size-3.5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-44 rounded-none font-mono">
        {options.map((option) => {
          const isActive = currentBy === option.sortBy && currentOrder === option.sortOrder;
          const Icon =
            option.icon === "date"
              ? option.sortOrder === "desc" ? CalendarArrowDown : CalendarArrowUp
              : option.sortOrder === "desc" ? ArrowDownWideNarrow : ArrowUpNarrowWide;

          return (
            <DropdownMenuItem
              key={`${option.sortBy}-${option.sortOrder}`}
              onClick={() => setParams({ sortBy: option.sortBy, sortOrder: option.sortOrder })}
              className={cn("text-sm", isActive && "bg-blue-50 font-semibold")}
            >
              <Icon className="size-4" />
              {option.label}
              <span className="text-[10px] text-gray-400">
                ({option.sortOrder === "asc" ? "ascending" : "descending"})
              </span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}