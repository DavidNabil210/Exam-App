import { ArrowLeft } from "lucide-react";

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-8 flex size-8 items-center justify-center border border-gray-200 text-gray-800 hover:bg-gray-50"
      aria-label="Back"
    >
      <ArrowLeft className="size-4" />
    </button>
  );
}