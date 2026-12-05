import Link from "next/link";
import { BackButton } from "@/components/shared/back-button";

type ResetLinkSentProps = {
  email: string;
  onBack: () => void;
};


export function ResetLinkSent({ email, onBack }: ResetLinkSentProps) {
  return (
    <div className="font-mono">
      <BackButton onClick={onBack} />

      <h1 className="mb-4 font-sans text-3xl font-bold text-gray-800">Password Reset Sent</h1>

      <p className="mb-6 text-sm text-gray-800">
        We have sent a password reset link to:
        <br />
        <span className="text-blue-600">{email}</span>.
      </p>

      <p className="mb-6 text-sm text-gray-800">
        Please check your inbox and follow the instructions to reset your password.
      </p>

      <p className="mb-12 text-xs text-gray-500">
        If you don&apos;t see the email within a few minutes, check your spam or junk folder.
      </p>

      <p className="text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-blue-600 hover:underline">
          Create yours
        </Link>
      </p>
    </div>
  );
}