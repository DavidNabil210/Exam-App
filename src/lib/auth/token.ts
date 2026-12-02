import "server-only";
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

// NextAuth's cookie name ("__Secure-" prefix is added on HTTPS in production)
const SESSION_COOKIES = ["__Secure-next-auth.session-token", "next-auth.session-token"];

/**
 * Get the backend token (the one we send as "Authorization: Bearer ...").
 * Works in Server Components, Route Handlers and Server Actions.
 */
export async function getAccessToken() {
  const cookieStore = await cookies();

  const raw = SESSION_COOKIES.map((name) => cookieStore.get(name)?.value).find(Boolean);
  if (!raw) return undefined;

  try {
    const jwt = await decode({ token: raw, secret: process.env.NEXTAUTH_SECRET! });
    return jwt?.accessToken;
  } catch {
    return undefined; // invalid / expired cookie
  }
}