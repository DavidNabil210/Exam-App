"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

type PageHeaderProps = {
  title: string;
  icon?: React.ReactNode; 
  showBack?: boolean;
};

export function PageHeader({ title, icon, showBack = true }: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex gap-2">
      {showBack && (
        <button
          type="button"
          onClick={() => router.back()}
          className="flex w-7 shrink-0 items-center justify-center border border-blue-600 text-blue-600 hover:bg-blue-50"
          aria-label="Go back"
        >
          <ChevronLeft className="size-4" />
        </button>
      )}

      <div className="flex flex-1 items-center gap-4 bg-blue-600 px-4 py-4 text-white [&_svg]:size-11 [&_svg]:stroke-[1.5]">
        {icon}
        <h1 className="text-3xl font-semibold">{title}</h1>
      </div>
    </div>
  );
}