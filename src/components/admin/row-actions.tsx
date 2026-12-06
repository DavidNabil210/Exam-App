"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Ellipsis, Eye, Pencil, Trash2 } from "lucide-react";
import type { ActionResult } from "@/lib/helpers/run-action";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmDialog } from "./confirm-dialog";

type RowActionsProps = {
  viewHref: string;
  editHref?: string; 
  onDelete?: () => Promise<ActionResult>; 
  deleteTitle: string; 
  deletedMessage: string; 
};

export function RowActions({ viewHref, editHref, onDelete, deleteTitle, deletedMessage }: RowActionsProps) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          className="flex size-7 items-center justify-center bg-gray-100 text-gray-600 hover:bg-gray-200"
          aria-label="Row actions"
        >
          <Ellipsis className="size-4" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="min-w-28 rounded-none font-mono">
          <DropdownMenuItem asChild>
            <Link href={viewHref}>
              <Eye className="size-4 text-green-600" />
              View
            </Link>
          </DropdownMenuItem>

          {editHref && (
            <DropdownMenuItem asChild>
              <Link href={editHref}>
                <Pencil className="size-4 text-blue-600" />
                Edit
              </Link>
            </DropdownMenuItem>
          )}

          {onDelete && (
            <DropdownMenuItem onClick={() => setConfirmOpen(true)}>
              <Trash2 className="size-4 text-red-600" />
              Delete
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {onDelete && (
        <ConfirmDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title={deleteTitle}
          onConfirm={onDelete}
          onSuccess={() => {
            toast.success(deletedMessage);
            router.refresh();
          }}
        />
      )}
    </>
  );
}