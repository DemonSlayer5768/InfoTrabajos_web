import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export function useDashboardControls() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
    } catch (cause) {
      setLogoutError(
        cause instanceof Error ? cause.message : "No se pudo cerrar sesión.",
      );
    } finally {
      navigate("/auth/login", { replace: true });
    }
  }

  return {
    menuOpen,
    setMenuOpen,
    query,
    setQuery,
    logoutError,
    handleLogout,
  };
}
