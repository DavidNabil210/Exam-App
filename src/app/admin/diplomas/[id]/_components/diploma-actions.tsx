"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Ban, LockOpen, Pencil, Trash2 } from "lucide-react";
import type { Diploma } from "@/lib/types/diplomas";
import { isSuperAdmin } from "@/lib/auth/roles";
import { deleteDiplomaAction, setDiplomaImmutableAction } from "@/actions/admin/diploma.actions";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";

export function DiplomaActions({ diploma, role }: { diploma: Diploma; role?: string }) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const superAdmin = isSuperAdmin(role);
  const canModify = !diploma.immutable || superAdmin;

  function toggleImmutable() {
    startTransition(async () => {
      const result = await setDiplomaImmutableAction(diploma.id, !diploma.immutable);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(diploma.immutable ? "The diploma is now editable." : "The diploma is now immutable.");
      router.refresh();
    });
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      {/* Only SUPER_ADMIN can change  */}
      {superAdmin && (
        <button
          type="button"
          onClick={toggleImmutable}
          disabled={isPending}
          className="flex h-9 items-center gap-2 bg-gray-200 px-4 text-gray-800 hover:bg-gray-300 disabled:opacity-50"
        >
          {diploma.immutable ? <LockOpen className="size-4" /> : <Ban className="size-4" />}
          {diploma.immutable ? "Make Mutable" : "Immutable"}
        </button>
      )}

      {canModify ? (
        <>
          <Link
            href={`/admin/diplomas/${diploma.id}/edit`}
            className="flex h-9 items-center gap-2 bg-blue-600 px-4 text-white hover:bg-blue-700"
          >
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
        title="Are you sure you want to delete this diploma?"
        onConfirm={() => deleteDiplomaAction(diploma.id)}
        onSuccess={() => {
          toast.success("The diploma has been deleted.");
          router.push("/admin/diplomas");
        }}
      />
    </div>
  );
}