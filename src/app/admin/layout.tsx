import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { isAdmin } from "@/lib/auth/roles";
import { DashboardSidebar } from "@/components/dashboard-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/login");
  // A normal user can't open admin pages
  if (!isAdmin(session.user.role)) redirect("/diplomas");

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <main className="flex-1 min-w-0 p-4">{children}</main>
    </div>
  );
}