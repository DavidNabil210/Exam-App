"use client";

import { useRouter } from "next/navigation";
import { Copy, Save, X } from "lucide-react";
import { AdminToolbar } from "@/components/admin/admin-toolbar";
import { cn } from "@/lib/utils";

type QuestionToolbarProps = {
  formId: string; 
  isSubmitting: boolean;
  bulkMode?: boolean;
  onToggleBulk?: () => void; 
};

export function QuestionToolbar({ formId, isSubmitting, bulkMode, onToggleBulk }: QuestionToolbarProps) {
  const router = useRouter();

  return (
    <AdminToolbar>
      <div>
        {onToggleBulk && (
          <button
            type="button"
            onClick={onToggleBulk}
            aria-pressed={bulkMode}
            className={cn(
              "flex h-9 items-center gap-2 px-4 text-sm",
              bulkMode ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            )}
          >
            <Copy className="size-4" />
            Bulk Add Mode
          </button>
        )}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-9 items-center gap-2 bg-gray-200 px-4 text-sm text-gray-800 hover:bg-gray-300"
        >
          <X className="size-4" />
          Cancel
        </button>
        <button
          type="submit"
          form={formId}
          disabled={isSubmitting}
          className="flex h-9 items-center gap-2 bg-green-600 px-4 text-sm text-white hover:bg-green-700 disabled:opacity-50"
        >
          <Save className="size-4" />
          {isSubmitting ? "Saving..." : "Save"}
        </button>
      </div>
    </AdminToolbar>
  );
}