"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { BookOpenText, EllipsisVertical, FolderCode, GraduationCap, ListChecks, LogOut, UserRound } from "lucide-react";
import elevate from "@/app/assets/elevate.png";
import { toImageUrl } from "@/lib/helpers/image-url";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin/diplomas", label: "Diplomas", icon: GraduationCap },
  { href: "/admin/exams", label: "Exams", icon: BookOpenText },
  { href: "/admin/account", label: "Account Settings", icon: UserRound },
  { href: "/admin/audit-logs", label: "Audit Log", icon: ListChecks },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;
  const avatar = toImageUrl(user?.profilePhoto);

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col bg-gray-800 font-mono text-gray-300">
      <div className="px-8 pt-10 pb-12">
        <Image src={elevate} alt="Elevate" width={160} height={30} className="brightness-0 invert" />
        <Link href="/admin/diplomas" className="mt-2 flex items-center gap-2 text-sm text-white">
          <FolderCode className="size-5" />
          Exam App
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-3 px-6">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 border px-3 py-2.5 text-sm transition-colors",
                isActive
                  ? "border-gray-500 bg-gray-700 text-white"
                  : "border-transparent hover:bg-gray-700/50 hover:text-white"
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logged-in admin + menu (logout) */}
      <div className="flex items-center gap-3 px-6 py-6">
        {avatar ? (
          <img src={avatar} alt="" className="size-10 object-cover" />
        ) : (
          <div className="flex size-10 items-center justify-center bg-gray-600 text-sm text-white">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-white">{user?.firstName}</p>
          <p className="truncate text-xs text-gray-400">{user?.email}</p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="text-gray-400 hover:text-white" aria-label="User menu">
            <EllipsisVertical className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top" className="rounded-none font-mono">
            <DropdownMenuItem
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="text-red-600 focus:text-red-600"
            >
              <LogOut className="size-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}