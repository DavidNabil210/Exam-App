"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { AlertDialog } from "radix-ui";
import { TriangleAlert, X } from "lucide-react";
import { deleteAccountAction } from "@/actions/user.actions";


export function DeleteAccountDialog() {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string>();

  async function handleDelete() {
    setDeleting(true);
    setError(undefined);

    const result = await deleteAccountAction();

    if (!result.success) {
      setError(result.message);
      setDeleting(false);
      return;
    }

    await signOut({ callbackUrl: "/login" });
  }

  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(value) => {
        if (deleting) return; 
        setOpen(value);
        setError(undefined);
      }}
    >
      <AlertDialog.Trigger asChild>
        <button
          type="button"
          className="h-11 w-full bg-red-50 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
        >
          Delete My Account
        </button>
      </AlertDialog.Trigger>

      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/50" />

        <AlertDialog.Content className="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 bg-white font-mono shadow-lg">
          <AlertDialog.Cancel asChild>
            <button
              type="button"
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>
          </AlertDialog.Cancel>

          <div className="flex flex-col items-center px-8 pt-10 pb-8 text-center">
            <div className="mb-8 flex size-20 items-center justify-center rounded-full bg-red-50">
              <div className="flex size-14 items-center justify-center rounded-full bg-red-100">
                <TriangleAlert className="size-8 text-red-600" />
              </div>
            </div>

            <AlertDialog.Title className="mb-2 text-base text-red-600">
              Are you sure you want to delete your account?
            </AlertDialog.Title>
            <AlertDialog.Description className="text-xs text-gray-500">
              This action is permanent and cannot be undone.
            </AlertDialog.Description>

            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-gray-200 px-8 py-6">
            <AlertDialog.Cancel asChild>
              <button
                type="button"
                disabled={deleting}
                className="h-11 bg-gray-200 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-300 disabled:opacity-50"
              >
                Cancel
              </button>
            </AlertDialog.Cancel>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="h-11 bg-red-600 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "Yes, delete"}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}