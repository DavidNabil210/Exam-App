"use client";

import { useState } from "react";
import { AlertDialog } from "radix-ui";
import { TriangleAlert, X } from "lucide-react";
import type { ActionResult } from "@/lib/helpers/run-action";

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string; 
  description?: string;
  confirmLabel?: string; 
  onConfirm: () => Promise<ActionResult>; 
  onSuccess?: () => void;
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description = "This action is permanent and cannot be undone.",
  confirmLabel = "Yes, delete",
  onConfirm,
  onSuccess,
}: ConfirmDialogProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();

  async function handleConfirm() {
    setPending(true);
    setError(undefined);

    const result = await onConfirm();
    setPending(false);

    if (!result.success) {
      setError(result.message);
      return;
    }

    onOpenChange(false);
    onSuccess?.();
  }

  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(value) => {
        if (pending) return; 
        setError(undefined);
        onOpenChange(value);
      }}
    >
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/50" />

        <AlertDialog.Content className="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 bg-white font-mono shadow-lg">
          <AlertDialog.Cancel asChild>
            <button type="button" className="absolute top-3 right-3 text-gray-400 hover:text-gray-600" aria-label="Close">
              <X className="size-4" />
            </button>
          </AlertDialog.Cancel>

          <div className="flex flex-col items-center px-8 pt-10 pb-8 text-center">
            <div className="mb-8 flex size-20 items-center justify-center rounded-full bg-red-50">
              <div className="flex size-14 items-center justify-center rounded-full bg-red-100">
                <TriangleAlert className="size-8 text-red-600" />
              </div>
            </div>
            <AlertDialog.Title className="mb-2 text-base text-red-600">{title}</AlertDialog.Title>
            <AlertDialog.Description className="text-xs text-gray-500">{description}</AlertDialog.Description>
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-gray-200 px-8 py-6">
            <AlertDialog.Cancel asChild>
              <button
                type="button"
                disabled={pending}
                className="h-11 bg-gray-200 text-sm font-medium text-gray-800 hover:bg-gray-300 disabled:opacity-50"
              >
                Cancel
              </button>
            </AlertDialog.Cancel>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={pending}
              className="h-11 bg-red-600 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {pending ? "Please wait..." : confirmLabel}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}