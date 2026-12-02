import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { loginUser } from "@/lib/api/auth/auth.api";
import type { LoginResponse } from "@/lib/types/auth";

export const authOptions: NextAuthOptions = {
  // Use OUR login page instead of NextAuth's default one
  pages: {
    signIn: "/login",
  },

  // Store the session inside an encrypted cookie (no database needed)
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },

  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        username: {},
        password: {},
      },

      // Runs on the server when we call signIn("credentials", {...})
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          throw new Error("Username and password are required");
        }

        // loginUser throws Error(message) if the backend says no,
        // and NextAuth sends that message back to the login page.
        const result = await loginUser({
          username: credentials.username,
          password: credentials.password,
        });

        // Some endpoints wrap the data in "payload", login may not → support both
        const data: LoginResponse = result.payload ?? result;

        // Whatever we return here arrives in the jwt() callback as "user"
        return {
          id: data.user.id,
          user: data.user,
          accessToken: data.token,
        };
      },
    }),
  ],

  callbacks: {
    // 1) Decides what is saved INSIDE the encrypted cookie
    async jwt({ token, user, trigger, session }) {
      // "user" only exists right after login
      if (user) {
        token.accessToken = user.accessToken;
        token.user = user.user;
      }

      // Later, when we call update({ user: {...} }) after editing the profile
      if (trigger === "update" && session?.user) {
        token.user = { ...token.user, ...session.user };
      }

      return token;
    },

    // 2) Decides what useSession() / getServerSession() return.
    //    We expose the user but NOT the backend token (it stays on the server).
    async session({ session, token }) {
      session.user = token.user;
      return session;
    },
  },
};