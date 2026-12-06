import "server-only";
import { notFound, redirect } from "next/navigation";
import { getAccessToken } from "@/lib/auth/token";
import { getDiploma } from "@/lib/api/admin/diplomas.admin.api";

export async function getDiplomaOr404(id: string) {
  const token = await getAccessToken();
  if (!token) redirect("/login");

  try {
    return await getDiploma(token, id);
  } catch {
    notFound();
  }
}