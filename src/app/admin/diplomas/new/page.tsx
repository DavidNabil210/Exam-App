import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { DiplomaForm } from "../_components/diploma-form";

export const metadata: Metadata = {
  title: "Add New Diploma | Admin",
};

export default function NewDiplomaPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Diplomas", href: "/admin/diplomas" }, { label: "Add New Diploma" }]} />
      <DiplomaForm />
    </>
  );
}