import { cn } from "@/lib/utils";

export function AdminToolbar({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-16 items-center justify-between gap-4 border-t border-gray-100 bg-white px-4 py-3", className)}>
      {children}
    </div>
  );
}