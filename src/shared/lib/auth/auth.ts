import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";
import { loginSchema } from "./auth.schema";
import { authControllerLogin } from "@/shared/api/generated";
import type { JWT } from "next-auth/jwt";
import { apiClient } from "@/shared/api/client.service";

function getAccessTokenExpiry(accessToken: string): number {
  const [, payload] = accessToken.split(".");

  if (!payload) {
    throw new Error("Invalid access token");
  }

  const decodedPayload = JSON.parse(
    Buffer.from(payload, "base64url").toString("utf-8"),
  );

  if (typeof decodedPayload.exp !== "number") {
    throw new Error("Access token has no expiration time");
  }

  return decodedPayload.exp * 1000;
}

// Refresh Access Token and rotate Refresh Token
async function refreshAccessToken(token: JWT): Promise<JWT> {
  try {
    if (!token.refreshCookie) {
      throw new Error("Refresh cookie is missing");
    }

    const response = await apiClient.post(
      "/auth/refresh",
      {},
      {
        headers: {
          Cookie: token.refreshCookie,
        },
      },
    );

    const setCookie = response.headers["set-cookie"];

    const newRefreshCookie = setCookie
      ?.find((cookie) => cookie.startsWith("refresh_token="))
      ?.split(";")[0];

    if (!response.data.accessToken || !newRefreshCookie) {
      throw new Error("Invalid refresh response");
    }

    return {
      ...token,
      accessToken: response.data.accessToken,
      refreshCookie: newRefreshCookie,
      accessTokenExpires: getAccessTokenExpiry(response.data.accessToken),
      error: undefined,
    };
  } catch (error) {
    console.error("Refresh token error:", error);

    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,

  providers: [
    Credentials({
      name: "Credentials",

      credentials: {
        email: {
          label: "email",
          type: "email",
          placeholder: "m@example.com",
        },
        password: {
          label: "password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const parsedCredentials = loginSchema.safeParse(credentials);

        if (!parsedCredentials.success) return null;

        const { email, password } = parsedCredentials.data;

        try {
          const response = await authControllerLogin({
            email,
            password,
          });

          const { accessToken, user } = response.data;

          const setCookie = response.headers["set-cookie"];

          const refreshCookie = setCookie
            ?.find((cookie) => cookie.startsWith("refresh_token="))
            ?.split(";")[0];

          if (!accessToken || !user || !refreshCookie) {
            throw new Error("Invalid authentication response");
          }

          return {
            id: String(user.id),
            email: user.email,
            name: user.username,
            role: user.role,
            accessToken,
            refreshCookie,
          };
        } catch (error) {
          console.error("Authentication failed:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        return {
          ...token,
          id: user.id,
          role: user.role,
          name: user.name,
          accessToken: user.accessToken,
          refreshCookie: user.refreshCookie,
          accessTokenExpires: getAccessTokenExpiry(user.accessToken),
        };
      }

      if (
        token.accessTokenExpires &&
        Date.now() < token.accessTokenExpires - 30_000
      ) {
        return token;
      }

      return refreshAccessToken(token);
    },

    async session({ session, token }) {
      session.user.id = token.id ?? "";
      session.user.role = token.role ?? "user";
      session.user.name = token.name ?? "";
      session.user.accessToken = token.accessToken ?? "";

      return session;
    },
  },
});

export async function logout() {
  "use server";

  const session = await auth();

  try {
    if (session?.user.accessToken) {
      await apiClient.post(
        "/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${session.user.accessToken}`,
          },
        },
      );
    }
  } catch (error) {
    console.error("Backend logout failed:", error);
  } finally {
    await signOut({
      redirectTo: "/signin",
    });
  }
}
