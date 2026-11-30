export type AuthUser = {
  id: number;
  username: string;
  email: string;
  role: "user" | "admin";
  accessToken: string;
  refreshCookie?: string;
};

export type LoginResponse = {
  user: AuthUser;
  accessToken: string;
};
