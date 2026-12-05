import type { Metadata } from "next";
import { ForgotPasswordFlow } from "./_components/forgot-password-flow";

export const metadata: Metadata = {
  title: "Forgot Password | Exam App",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordFlow />;
}