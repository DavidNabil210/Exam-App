import { CircleCheck } from "lucide-react";

export function FormSuccess({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="relative border border-green-600 bg-green-50 px-4 py-2.5 text-center text-sm text-green-700"
    >
      <CircleCheck className="absolute -top-2.5 left-1/2 size-5 -translate-x-1/2 bg-white text-green-600" />
      {message}
    </div>
  );
}