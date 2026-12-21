import { useCallback, useEffect, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";
import { apiFetch } from "@/api/client";
import { clearAuthTokens, saveAuthTokens } from "@/api/session";
import { AuthContext } from "@/hooks/useAuth";
import type { AuthContextValue, AuthSession, Me } from "@/hooks/useAuth";

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<Me | null>(null);
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem("accessToken")),
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("accessToken");
    if (!token) {
      return () => {
        active = false;
      };
    }

    apiFetch<Me>("/users/me")
      .then((me) => {
        if (active) setUser(me);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error ? cause.message : "Error al cargar usuario",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback((session: AuthSession) => {
    saveAuthTokens(session);
    setError(null);
    setUser(session.user);
    setLoading(false);
  }, []);

  const logout = useCallback(async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    try {
      if (refreshToken) {
        await apiFetch("/auth/logout", {
          method: "POST",
          body: JSON.stringify({ refreshToken }),
        });
      }
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "No se pudo cerrar sesión.",
      );
      throw cause;
    } finally {
      clearAuthTokens();
      setUser(null);
      setLoading(false);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, error, login, logout, setUser }),
    [user, loading, error, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
