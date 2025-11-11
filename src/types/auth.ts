export type UserRole = "STUDENT" | "SUPERVISOR" | "ADMIN";

export interface DecodedToken {
  sub: string;
  role?: string | UserRole;
  exp?: number;
  [key: string]: any;
}

export interface AuthUser {
  username: string;
  role: string | UserRole;
}

export interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
}
