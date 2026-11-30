import "next-auth";
import "next-auth/jwt";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    role: "user" | "admin";
    accessToken: string;
    refreshCookie?: string;
  }

  interface Session {
    user: {
      id: string;
      role: "user" | "admin";
      accessToken: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: "user" | "admin";
    accessToken?: string;
    refreshCookie?: string;
    accessTokenExpires?: number;
    error?: "RefreshAccessTokenError";
  }
}
