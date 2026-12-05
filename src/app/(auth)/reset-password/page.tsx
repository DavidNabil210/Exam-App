import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "./_components/reset-password-form";

export const metadata: Metadata = {
  title: "Create a New Password | Exam App",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <div className="font-mono">
        <h1 className="mb-4 font-sans text-3xl font-bold text-gray-800">Invalid Link</h1>
        <p className="mb-8 text-sm text-gray-500">
          This password reset link is invalid or incomplete. Please request a new one.
        </p>
        <Link href="/forgot-password" className="auth-button flex items-center justify-center">
          Request a new link
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="mb-2 text-3xl font-bold text-gray-800">Create a New Password</h1>
      <p className="mb-10 font-mono text-sm text-gray-500">
        Create a new strong password for your account.
      </p>

      <ResetPasswordForm token={token} />

      <p className="mt-8 text-center font-mono text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-blue-600 hover:underline">
          Create yours
        </Link>
      </p>
    </>
  );
}