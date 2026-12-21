import { useCallback, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "@/api/auth";
import type { Role } from "@/api/types";
import { useAuth } from "@/hooks/useAuth";

function dashboardForRoles(roles: Role[]) {
  if (roles.includes("ADMIN")) return "/dashboard/admin";
  if (roles.includes("WORKER") && !roles.includes("CLIENT")) {
    return "/dashboard/worker";
  }
  return "/dashboard/client";
}

export function useLogin() {
  const navigate = useNavigate();
  const { login, error: authError } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const onTurnstileExpire = useCallback(() => {
    setTurnstileToken("");
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    if (!turnstileToken) {
      setError("Completa la verificación de seguridad para continuar.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const session = await loginUser(email, password, turnstileToken);
      login(session);
      navigate(dashboardForRoles(session.user.roles), { replace: true });
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Ocurrió un error al iniciar sesión",
      );
      setTurnstileToken("");
      setTurnstileResetKey((current) => current + 1);
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    error: error || authError || "",
    turnstileToken,
    turnstileResetKey,
    onSubmit,
    onTurnstileToken: setTurnstileToken,
    onTurnstileExpire,
  };
}
