import { useEffect, useState } from "react";
import { apiFetch } from "@/api/client";

export type Me = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  phone?: string | null;
  profileImage?: string | null;
  status: string;
  roles: string[];
  hasWorkerProfile: boolean;
  hasClientProfile: boolean;
  createdAt?: string;
};

export function useAuth() {
  const [user, setUser] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      setLoading(false);
      return;
    }

    apiFetch<Me>("/users/me")
      .then((me) => setUser(me))
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Error al cargar usuario",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  return { user, loading, error, setUser };
}

export async function logout() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (refreshToken) {
    await apiFetch("/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    }).catch(() => {});
  }
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
}
