import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { resendVerification, verifyEmail } from "@/api/auth";
import { useAuth } from "@/hooks/useAuth";

export type VerificationState = "waiting" | "ready" | "loading" | "error";

export default function useVerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const token = searchParams.get("token");
  const email = searchParams.get("email");
  const [state, setState] = useState<VerificationState>(() =>
    token ? "ready" : email ? "waiting" : "error",
  );
  const [message, setMessage] = useState(() =>
    email
      ? `Enviamos un enlace de verificación a ${email}. Revisa tu bandeja de entrada y la carpeta de spam.`
      : token
        ? ""
        : "El enlace de verificación no contiene un token.",
  );
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [resendError, setResendError] = useState("");

  async function handleResend() {
    if (!email || resending) {
      return;
    }

    setResending(true);
    setResendMessage("");
    setResendError("");

    try {
      const result = await resendVerification(email);
      if (!result.success) {
        throw new Error(result.message || "No se pudo reenviar el correo.");
      }
      setResendMessage(result.message);
    } catch (error) {
      setResendError(
        error instanceof Error
          ? error.message
          : "No se pudo reenviar el correo de verificación.",
      );
    } finally {
      setResending(false);
    }
  }

  async function handleVerify() {
    if (!token || state === "loading") {
      return;
    }

    setState("loading");
    setMessage("");

    try {
      const result = await verifyEmail(token);
      if (!result.success) {
        throw new Error(result.message || "No se pudo verificar el correo.");
      }

      login(result);

      const roles = result.user.roles;
      const destination =
        roles.includes("ADMIN")
          ? "/dashboard/admin"
          : roles.includes("WORKER") && !roles.includes("CLIENT")
            ? "/dashboard/worker"
            : "/dashboard/client";

      navigate(destination, { replace: true });
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "No se pudo verificar el correo electrónico.",
      );
      setState("error");
    }
  }

  return {
    token,
    email,
    state,
    message,
    resending,
    resendMessage,
    resendError,
    onVerify: handleVerify,
    onResend: handleResend,
  };
}
