import { createContext, useContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { AuthUser } from "@/api/types";

export type Me = AuthUser & {
  profileImage?: string | null;
  hasWorkerProfile?: boolean;
  hasClientProfile?: boolean;
  createdAt?: string;
};

export type AuthSession = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

export type AuthContextValue = {
  user: Me | null;
  loading: boolean;
  error: string | null;
  login: (session: AuthSession) => void;
  logout: () => Promise<void>;
  setUser: Dispatch<SetStateAction<Me | null>>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }
  return context;
}
