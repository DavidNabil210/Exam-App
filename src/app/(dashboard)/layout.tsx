import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { isAdmin } from "@/lib/auth/roles";
import { DashboardSidebar } from "@/components/dashboard-sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // The proxy already blocks visitors without a session,
  // this is a second safety check on the server.
  if (!session) redirect("/login");

  // Admins have their own section
  if (isAdmin(session.user.role)) redirect("/admin/diplomas");

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}