import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { loginUser } from "@/lib/api/auth/auth.api";
import type { LoginResponse } from "@/lib/types/auth";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 7, 
  },

  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        username: {},
        password: {},
      },

      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          throw new Error("Username and password are required");
        }

   
               let result;
        try {
          result = await loginUser({
            username: credentials.username,
            password: credentials.password,
          });
        } catch (error) {
          const isBackendMessage = error instanceof Error && error.name !== "TypeError";
          throw new Error(isBackendMessage ? error.message : "Something went wrong");
        }

        const data: LoginResponse = result.payload ?? result;

        return {
          id: data.user.id,
          user: data.user,
          accessToken: data.token,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.user = user.user;
      }

      if (trigger === "update" && session?.user) {
        token.user = { ...token.user, ...session.user };
      }

      return token;
    },

    async session({ session, token }) {
      session.user = token.user;
      return session;
    },
  },
};