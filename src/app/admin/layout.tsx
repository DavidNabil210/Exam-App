import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { isAdmin } from "@/lib/auth/roles";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/login");
  if (!isAdmin(session.user.role)) redirect("/diplomas");

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex min-w-0 flex-1 flex-col bg-gray-100 font-mono">{children}</main>
    </div>
  );
}