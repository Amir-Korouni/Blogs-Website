import "next-auth";
import "next-auth/jwt";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    role: "user" | "admin";
    avatar: {
      id: number;
    } | null;
    accessToken: string;
    refreshCookie?: string;
  }

  interface Session {
    error?: "RefreshAccessTokenError";
    user: {
      id: string;
      role: "user" | "admin";
      accessToken: string;
      avatar: {
        id: number;
      } | null;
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
    avatar: {
      id: number;
    } | null;
  }
}
