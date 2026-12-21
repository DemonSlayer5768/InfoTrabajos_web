import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Inbox,
  LoaderCircle,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { VerificationState } from "@/hooks/useVerifyEmail";

type VerifyEmailViewProps = {
  token: string | null;
  email: string | null;
  state: VerificationState;
  message: string;
  resending: boolean;
  resendMessage: string;
  resendError: string;
  onVerify: () => Promise<void>;
  onResend: () => Promise<void>;
};

export default function VerifyEmailView({
  token,
  email,
  state,
  message,
  resending,
  resendMessage,
  resendError,
  onVerify,
  onResend,
}: VerifyEmailViewProps) {
  const hasError =
    (Boolean(token) && state === "error") ||
    Boolean(resendError) ||
    (!token && !email);
  const statusText = token
    ? state === "loading"
      ? "Estamos verificando tu correo..."
      : state === "error"
        ? message
        : "Confirma tu dirección para activar tu cuenta."
    : resendError ||
      resendMessage ||
      (email
        ? "¿No lo encuentras? Revisa también la carpeta de spam o correo no deseado."
        : message);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background px-5 py-6 text-foreground sm:px-8 sm:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-primary"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <Link
          to="/"
          aria-label="Inicio"
          className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Check size={18} strokeWidth={2.8} aria-hidden="true" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            Info<span className="text-primary">Trabajos</span>
          </span>
        </Link>
        <span className="hidden items-center gap-2 text-xs font-medium text-muted-foreground sm:flex">
          <ShieldCheck size={15} aria-hidden="true" /> Conexión segura
        </span>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center justify-center py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_24px_80px_-32px_rgba(20,40,65,0.22)] md:grid-cols-[0.88fr_1.12fr]">
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground md:flex lg:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-14 size-64 rounded-full border border-primary-foreground/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 top-0 size-40 rounded-full border border-primary-foreground/10"
            />
            <div className="relative">
              <div className="flex size-12 items-center justify-center rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10">
                <Mail size={22} strokeWidth={1.7} aria-hidden="true" />
              </div>
              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                Un último paso
              </p>
              <h2 className="mt-4 max-w-xs text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] lg:text-[2.5rem]">
                Tu cuenta empieza con confianza.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/70">
                Confirmar tu correo nos ayuda a mantener tu cuenta segura y a
                que siempre puedas volver a entrar.
              </p>
            </div>
            <div className="relative flex items-center gap-3 border-t border-primary-foreground/15 pt-6">
              <div className="flex size-9 items-center justify-center rounded-full bg-primary-foreground/10">
                <CheckCircle2 size={17} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold">Protegemos tu acceso</p>
                <p className="mt-1 text-xs text-primary-foreground/60">
                  Verificación de correo electrónico
                </p>
              </div>
            </div>
          </aside>

          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
            <div className="mx-auto w-full max-w-md">
              <div className="relative mx-auto mb-8 flex size-21 items-center justify-center rounded-[1.6rem] border border-border bg-muted">
                <Inbox
                  size={34}
                  strokeWidth={1.45}
                  className="text-primary"
                  aria-hidden="true"
                />
                <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full border-[3px] border-card bg-primary text-primary-foreground">
                  <Mail size={12} aria-hidden="true" />
                </span>
              </div>

              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Verificación de cuenta
                </p>
                <h1 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                  {token
                    ? "Confirma tu correo"
                    : email
                      ? "Revisa tu correo"
                      : "Enlace no válido"}
                </h1>
                <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                  {token
                    ? "Confirma tu dirección de correo electrónico para activar tu cuenta."
                    : email
                      ? `Te enviamos un enlace a ${email} para confirmar tu dirección y activar tu cuenta.`
                      : "Este enlace no incluye un correo ni un token de verificación. Vuelve al registro para solicitar uno nuevo."}
                </p>
              </div>

              {(email || token) && (
                <div className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-muted/70 px-4 py-3.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-card text-primary shadow-sm">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      {email ? "Enlace enviado a" : "Enlace de verificación"}
                    </p>
                    <p className="truncate text-sm font-semibold">
                      {email ?? "Token recibido"}
                    </p>
                  </div>
                  <CheckCircle2
                    size={17}
                    className="ml-auto shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </div>
              )}

              <div
                className={`mt-6 flex gap-3 rounded-xl border px-4 py-3.5 text-left ${
                  hasError
                    ? "border-danger/30 bg-danger/10"
                    : "border-primary/15 bg-primary/4.5"
                }`}
                role={hasError ? "alert" : "status"}
                aria-live="polite"
              >
                <span
                  className={`mt-0.5 shrink-0 ${
                    hasError ? "text-danger" : "text-primary"
                  }`}
                >
                  {state === "loading" ? (
                    <LoaderCircle
                      size={16}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : hasError ? (
                    <ShieldCheck size={16} aria-hidden="true" />
                  ) : (
                    <Mail size={16} aria-hidden="true" />
                  )}
                </span>
                <p
                  className={`text-xs leading-5 ${
                    hasError ? "text-danger" : "text-muted-foreground"
                  }`}
                >
                  {statusText}
                </p>
              </div>

              {token ? (
                <button
                  type="button"
                  onClick={onVerify}
                  disabled={state === "loading"}
                  className="cursor-pointer mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
                >
                  {state === "loading" ? (
                    <LoaderCircle
                      size={16}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2 size={16} aria-hidden="true" />
                  )}
                  {state === "loading"
                    ? "Verificando correo..."
                    : state === "error"
                      ? "Intentar de nuevo"
                      : "Verificar correo"}
                </button>
              ) : email ? (
                <button
                  type="button"
                  onClick={onResend}
                  disabled={resending}
                  className=" cursor-pointer mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
                >
                  <RefreshCw
                    size={16}
                    className={resending ? "animate-spin" : ""}
                    aria-hidden="true"
                  />
                  {resending ? "Enviando enlace..." : "Reenviar correo"}
                </button>
              ) : (
                <Link
                  to="/auth/register"
                  className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Volver al registro
                </Link>
              )}

              {token && email && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={onResend}
                    disabled={resending}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-wait disabled:opacity-60"
                  >
                    <RefreshCw
                      size={15}
                      className={resending ? "animate-spin" : ""}
                      aria-hidden="true"
                    />
                    {resending
                      ? "Enviando enlace..."
                      : "Solicitar un nuevo enlace"}
                  </button>
                  {(resendMessage || resendError) && (
                    <p
                      role={resendError ? "alert" : "status"}
                      className={`mt-2 text-center text-xs ${
                        resendError ? "text-danger" : "text-primary"
                      }`}
                    >
                      {resendError || resendMessage}
                    </p>
                  )}
                </div>
              )}

              <Link
                to="/auth/login"
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowLeft size={15} aria-hidden="true" /> Volver al inicio de
                sesión
              </Link>

              <p className="mt-8 text-center text-xs leading-5 text-muted-foreground">
                ¿Necesitas ayuda?{" "}
                <a
                  href="mailto:soporte@ejemplo.com"
                  className="font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                >
                  Contacta con soporte
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-center pt-2 text-[11px] text-muted-foreground sm:justify-between">
        <span>© 2026 InfoTrabajos</span>
        <span className="hidden sm:inline">Tu seguridad importa.</span>
      </footer>
    </main>
  );
}
