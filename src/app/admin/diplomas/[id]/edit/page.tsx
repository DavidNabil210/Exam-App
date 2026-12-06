import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { isSuperAdmin } from "@/lib/auth/roles";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { getDiplomaOr404 } from "../../_lib/get-diploma-or-404";
import { DiplomaForm } from "../../_components/diploma-form";

export const metadata: Metadata = {
  title: "Edit Diploma | Admin",
};

export default async function EditDiplomaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const diploma = await getDiplomaOr404(id);
  const session = await getServerSession(authOptions);


  if (diploma.immutable && !isSuperAdmin(session?.user.role)) {
    redirect(`/admin/diplomas/${id}`);
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Diplomas", href: "/admin/diplomas" },
          { label: diploma.title, href: `/admin/diplomas/${id}` },
          { label: "Edit" },
        ]}
      />
      <DiplomaForm diploma={diploma} />
    </>
  );
}