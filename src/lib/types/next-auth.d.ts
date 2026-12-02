// Teach TypeScript the shape of OUR session (instead of NextAuth's default name/email/image)
import type { AppUser } from "@/lib/types/auth";

declare module "next-auth" {
  // What authorize() returns
  interface User {
    id: string;
    user: AppUser;
    accessToken: string;
  }

  // What useSession() / getServerSession() give you
  interface Session {
    user: AppUser;
  }
}

declare module "next-auth/jwt" {
  // What is stored inside the encrypted cookie
  interface JWT {
    user: AppUser;
    accessToken: string;
  }
}