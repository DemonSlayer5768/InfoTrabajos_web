"use client";

import { useCallback, useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  LoaderCircle,
  Mail,
  Sparkles,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "@/api/auth";
import { TurnstileWidget } from "@/features/auth/components/TurnstileWidget";

export function LoginForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken("");
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!turnstileToken) {
      setError("Completa la verificación de seguridad para continuar.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await loginUser(email, password, turnstileToken);

      localStorage.setItem("accessToken", result.accessToken);
      localStorage.setItem("refreshToken", result.refreshToken);

      const roles = result.user.roles;
      const isWorker = roles.includes("WORKER");
      const isClient = roles.includes("CLIENT");

      if (isWorker && !isClient) {
        navigate("/dashboard/worker");
      } else if (isClient && !isWorker) {
        navigate("/dashboard/client");
      } else {
        // BOTH
        navigate("/dashboard/client");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al iniciar sesión",
      );
      setTurnstileToken("");
      setTurnstileResetKey((current) => current + 1);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-7 space-y-4"
      aria-busy={loading}
    >
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-bold text-text">
          Correo electrónico
        </label>
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
          />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="tu@correo.com"
            className="h-13 w-full rounded-xl border border-border bg-surface pl-12 pr-4 text-sm text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="text-sm font-bold text-text">
            Contraseña
          </label>
          <button
            type="button"
            className="text-xs font-bold text-primary underline-offset-4 hover:underline"
          >
            ¿La olvidaste?
          </button>
        </div>
        <div className="relative">
          <LockKeyhole
            aria-hidden="true"
            className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
          />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            placeholder="••••••••"
            className="h-13 w-full rounded-xl border border-border bg-surface pl-12 pr-12 text-sm text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
          <button
            type="button"
            aria-label={
              showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            }
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-subtle hover:text-text"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="size-5" />
            ) : (
              <Eye aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>
      <label className="flex items-center gap-2 text-xs text-text-muted">
        <input
          type="checkbox"
          className="cursor-pointer size-4 rounded border-border accent-primary"
        />{" "}
        Mantener mi sesión iniciada
      </label>
      <TurnstileWidget
        key={turnstileResetKey}
        onToken={setTurnstileToken}
        onExpire={handleTurnstileExpire}
      />
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={loading || !turnstileToken}
        className="cursor-pointer group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            Ingresando...
          </>
        ) : (
          <>
            Iniciar sesión
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      <p className="text-center text-xs text-text-muted">
        ¿Aún no tienes una cuenta?{" "}
        <Link
          to="/auth/register"
          className="font-bold text-primary underline-offset-4 hover:underline"
        >
          Regístrate gratis
        </Link>
      </p>
    </form>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex size-10 rotate-[-7deg] items-center justify-center rounded-xl bg-warning shadow-md shadow-border">
        <span className="sr-only">InfoTrabajos</span>
      </span>
      <span className="text-xl font-black tracking-tight text-text">
        Info<span className="text-warning">Trabajos</span>
      </span>
    </div>
  );
}

export function LoginVisualPanel() {
  return (
    <section className="relative hidden min-h-162.5 overflow-hidden bg-surface-2 lg:flex lg:w-[50%] lg:flex-col lg:justify-between lg:p-10">
      <div className="auth-grid absolute inset-0 opacity-50" />
      <div className="relative z-10">
        <Logo />
      </div>
      <div className="relative z-10 max-w-lg pb-4">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-warning bg-warning/10 px-4 py-2 text-xs font-bold text-text">
          <Sparkles className="size-4" /> La forma más simple de resolverlo
        </div>
        <h2 className="text-balance text-5xl font-black leading-[.98] tracking-tight text-text xl:text-6xl">
          Encuentra
          <br />
          ayuda.
          <br />
          <span className="text-warning">Haz que pase.</span>
        </h2>
        <p className="mt-6 max-w-md text-base leading-7 text-text-muted">
          Conecta con profesionales verificados para cualquier tarea, grande o
          pequeña. Cotiza, compara y elige con total confianza.
        </p>
        <div className="mt-8 flex items-center gap-3 text-xs font-bold text-text">
          <span className="flex -space-x-2">
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-surface bg-warning">
              M
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-surface bg-info text-text">
              G
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-surface bg-surface-2">
              L
            </span>
          </span>
          Más de 10,000 personas ya confían
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -right-12.5 size-80 rounded-full border-26 border-warning/30"
      />
      <div
        aria-hidden="true"
        className="absolute right-16 top-32 size-32 rounded-full bg-warning/25"
      />
    </section>
  );
}

export function LoginCard() {
  return (
    <section className="flex w-full max-w-xl flex-col justify-center bg-surface px-6 py-10 sm:px-12 lg:w-[50%] lg:px-20 xl:px-24">
      <div className="mb-12 lg:hidden">
        <Logo />
      </div>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
          Hola de nuevo
        </p>
        <h1 className="mt-3 text-balance text-4xl font-black leading-tight tracking-tight text-text">
          Inicia sesión en tu cuenta
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-text-muted">
          Nos alegra verte. Ingresa tus datos para continuar donde lo dejaste.
        </p>
        <LoginForm />
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-bg px-0 py-0 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl overflow-hidden bg-surface shadow-2xl shadow-primary/15 sm:rounded-4xl">
        <LoginVisualPanel />
        <LoginCard />
      </div>
    </main>
  );
}
