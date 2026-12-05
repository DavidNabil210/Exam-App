import type { Metadata } from "next";
import { RegisterFlow } from "./_components/register-flow";

export const metadata: Metadata = {
  title: "Create Account | Exam App",
};

export default function RegisterPage() {
  return <RegisterFlow />;
}