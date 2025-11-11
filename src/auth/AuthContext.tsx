import React, { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContextType, AuthUser, DecodedToken } from "../types/auth";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const applyToken = (jwt: string | null) => {
    if (!jwt) {
      localStorage.removeItem("rt_jwt");
      setUser(null);
      setToken(null);
      return;
    }

    try {
      const decoded = jwtDecode<DecodedToken>(jwt);
      const now = Date.now() / 1000;

      if (decoded.exp && decoded.exp < now) {
        localStorage.removeItem("rt_jwt");
        setUser(null);
        setToken(null);
        return;
      }

      const authUser: AuthUser = {
        username: decoded.sub,
        role: decoded.role || "STUDENT",
      };

      localStorage.setItem("rt_jwt", jwt);
      setUser(authUser);
      setToken(jwt);
    } catch {
      localStorage.removeItem("rt_jwt");
      setUser(null);
      setToken(null);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("rt_jwt");
    if (saved) applyToken(saved);
    setLoading(false);
  }, []);

  const login = (jwt: string) => applyToken(jwt);
  const logout = () => applyToken(null);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
