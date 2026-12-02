import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";

// NextAuth's own endpoints: /api/auth/signin, /api/auth/session, /api/auth/signout ...
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };