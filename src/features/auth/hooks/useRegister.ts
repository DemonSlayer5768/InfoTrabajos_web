import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "@/api/auth";
import type { RegisterIntent } from "@/api/types";

export function useRegister() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [intent, setIntent] = useState<RegisterIntent>("CLIENT");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setLoading(true);
    setError("");
    try {
      const result = await registerUser({
        name: String(formData.get("name") ?? ""),
        lastName: String(formData.get("lastName") ?? ""),
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        intent,
      });
      form.reset();
      navigate(`/verify-email?email=${encodeURIComponent(result.user.email)}`, {
        replace: true,
      });
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Ocurrió un error al registrar el usuario",
      );
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, intent, setIntent, onSubmit };
}
