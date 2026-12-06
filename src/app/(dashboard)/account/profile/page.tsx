import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token";
import { getProfile } from "@/lib/api/users/users.api";
import { ProfileForm } from "../_components/profile-form";

export const metadata: Metadata = {
  title: "Profile | Exam App",
};

export default async function ProfilePage() {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  const { user } = await getProfile(token);

  return <ProfileForm user={user} />;
}