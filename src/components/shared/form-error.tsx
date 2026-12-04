import { CircleX } from "lucide-react";

export function FormError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="relative border border-red-600 bg-red-50 px-4 py-2.5 text-center text-sm text-red-600"
    >
     
      <CircleX className="absolute -top-2.5 left-1/2 size-5 -translate-x-1/2 bg-white text-red-600" />
      {message}
    </div>
  );
}