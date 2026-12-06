"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Ban, LockOpen, Pencil, Trash2 } from "lucide-react";
import { isSuperAdmin } from "@/lib/auth/roles";
import type { ActionResult } from "@/lib/helpers/run-action";
import { ConfirmDialog } from "./confirm-dialog";

type ViewActionsProps = {
  entity: string; 
  immutable: boolean;
  role?: string;
  editHref: string;
  afterDeleteHref: string; 
  onToggleImmutable: (immutable: boolean) => Promise<ActionResult>;
  onDelete: () => Promise<ActionResult>;
};

export function ViewActions({
  entity,
  immutable,
  role,
  editHref,
  afterDeleteHref,
  onToggleImmutable,
  onDelete,
}: ViewActionsProps) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const superAdmin = isSuperAdmin(role);
  const canModify = !immutable || superAdmin;

  function toggleImmutable() {
    startTransition(async () => {
      const result = await onToggleImmutable(!immutable);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(immutable ? `The ${entity} is now editable.` : `The ${entity} is now immutable.`);
      router.refresh();
    });
  }

  return (
    <div className="flex shrink-0 items-center gap-2 text-sm">
      {superAdmin && (
        <button
          type="button"
          onClick={toggleImmutable}
          disabled={isPending}
          className="flex h-9 items-center gap-2 bg-gray-200 px-4 text-gray-800 hover:bg-gray-300 disabled:opacity-50"
        >
          {immutable ? <LockOpen className="size-4" /> : <Ban className="size-4" />}
          {immutable ? "Make Mutable" : "Immutable"}
        </button>
      )}

      {canModify ? (
        <>
          <Link href={editHref} className="flex h-9 items-center gap-2 bg-blue-600 px-4 text-white hover:bg-blue-700">
            <Pencil className="size-4" />
            Edit
          </Link>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="flex h-9 items-center gap-2 bg-red-600 px-4 text-white hover:bg-red-700"
          >
            <Trash2 className="size-4" />
            Delete
          </button>
        </>
      ) : (
        <span className="text-xs text-gray-400">Immutable: only a super admin can change it</span>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Are you sure you want to delete this ${entity}?`}
        onConfirm={onDelete}
        onSuccess={() => {
          toast.success(`The ${entity} has been deleted.`);
          router.push(afterDeleteHref);
        }}
      />
    </div>
  );
}