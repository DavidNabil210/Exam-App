"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { CircleUserRound, Lock, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { path: "/profile", label: "Profile", icon: CircleUserRound },
  { path: "/change-password", label: "Change Password", icon: Lock },
];

export function AccountNav() {
  const pathname = usePathname();
  const base = pathname.startsWith("/admin") ? "/admin/account" : "/account";

  return (
    <aside className="flex w-56 shrink-0 flex-col justify-between bg-white p-4 font-mono text-sm">
      <nav className="flex flex-col gap-2">
        {tabs.map(({ path, label, icon: Icon }) => {
          const href = base + path;
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-4 py-2.5 transition-colors",
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <Icon className="size-4.5" />
              {label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="flex items-center gap-2.5 bg-red-50 px-4 py-2.5 text-red-600 transition-colors hover:bg-red-100"
      >
        <LogOut className="size-4.5" />
        Logout
      </button>
    </aside>
  );
}