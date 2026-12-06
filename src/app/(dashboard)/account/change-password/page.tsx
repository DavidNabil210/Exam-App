import type { Metadata } from "next";
import { ChangePasswordForm } from "../_components/change-password-form";

export const metadata: Metadata = {
  title: "Change Password | Exam App",
};

export default function ChangePasswordPage() {
  return <ChangePasswordForm />;
}