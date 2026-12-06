import { UserRound } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHeader } from "@/components/shared/page-header";
import { AccountNav } from "./_components/account-nav";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Breadcrumbs items={[{ label: "Home", href: "/diplomas" }, { label: "Account" }]} />

      <div className="flex flex-1 flex-col gap-6 p-6">
        <PageHeader title="Account Settings" icon={<UserRound />} />

        <div className="flex flex-1 gap-6">
          <AccountNav />
          <section className="flex-1 bg-white p-6 font-mono">{children}</section>
        </div>
      </div>
    </div>
  );
}