import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { isAdmin } from "@/lib/auth/roles";

// Pages anyone can open WITHOUT logging in
const AUTH_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

// Where a logged-in user lands by default
const HOME = "/diplomas";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Reads and decrypts NextAuth's cookie (null if not logged in)
  const token = await getToken({ req: request });

  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // 1) Not logged in and trying to open a protected page → go to login
  if (!token && !isAuthRoute) {
    const loginUrl = new URL("/login", request.url);
    if (pathname !== "/") loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2) Already logged in and opening login/register/... → send them home
  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL(HOME, request.url));
  }

  // 3) Normal user trying to open admin pages
  if (token && pathname.startsWith("/admin") && !isAdmin(token.user?.role)) {
    return NextResponse.redirect(new URL(HOME, request.url));
  }

  return NextResponse.next();
}

// Run on every page except API routes, Next internals and static files
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp)$).*)"],
};