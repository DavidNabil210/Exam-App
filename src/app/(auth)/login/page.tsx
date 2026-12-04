import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./_components/login-form";

export const metadata: Metadata = {
  title: "Login | Exam App",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-10 text-3xl font-bold text-gray-800">Login</h1>

      <Suspense>
        <LoginForm />
      </Suspense>
    </>
  );
}