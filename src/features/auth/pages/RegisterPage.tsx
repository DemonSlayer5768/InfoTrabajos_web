"use client";
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";

import { registerUser } from "@/api/auth";

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2"
      aria-label="InfoTrabajos, inicio"
    >
      <span className="relative flex size-10 rotate-[-7deg] items-center justify-center rounded-xl bg-[#f5ab00] shadow-[5px_5px_0_#d5e0e9]" />
      <span className="text-xl font-black tracking-tight text-[#082d5c]">
        Info<span className="text-[#f5ab00]">Trabajos</span>
      </span>
    </Link>
  );
}

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    try {
      const result = await registerUser(data);

      setSuccess("Cuenta creada correctamente");
      form.reset();
      console.log("Respuesta:", result);

      // Aquí normalmente guardarías el token:
      // localStorage.setItem("accessToken", result.accessToken);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al registrar el usuario",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5faff] px-0 py-0 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl overflow-hidden bg-white shadow-[0_24px_80px_-32px_rgba(8,45,92,.35)] sm:rounded-4xl">
        {/* Lado izquierdo (ilustración) */}
        <section className="relative hidden min-h-162.5 overflow-hidden bg-[#eaf6fd] lg:flex lg:w-[50%] lg:flex-col lg:justify-between lg:p-10">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(#d9eaf3 1px, transparent 1px), linear-gradient(90deg, #d9eaf3 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="relative z-10">
            <Logo />
          </div>
          <div className="relative z-10 max-w-lg pb-4">
            <div className="mb-5 inline-flex rounded-full border border-[#f3c55a] bg-[#fff9e8] px-4 py-2 text-xs font-bold text-[#775000]">
              Únete a la comunidad
            </div>
            <h2 className="text-balance text-5xl font-black leading-[.98] tracking-tight text-[#082d5c] xl:text-6xl">
              Haz que tus
              <br />
              <span className="text-[#f5ab00]">ideas pasen.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-[#526b85]">
              Crea tu cuenta y conecta con personas que pueden ayudarte a
              resolver cualquier tarea.
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs font-bold text-[#082d5c]">
              <span className="flex -space-x-2">
                <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#f5ab00]">
                  M
                </span>
                <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#087fc0] text-white">
                  G
                </span>
                <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#d9eaf3]">
                  L
                </span>
              </span>
              Más de 10,000 personas ya confían
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-20 -right-12.5 size-80 rounded-full border-26 border-[#f5ab00]/30"
          />
          <div
            aria-hidden="true"
            className="absolute right-16 top-32 size-32 rounded-full bg-[#f5ab00]/25"
          />
        </section>

        {/* Formulario */}
        <section className="flex w-full flex-col justify-center bg-white px-6 py-10 sm:px-12 lg:w-[50%] lg:px-20 xl:px-24">
          <div className="mb-12 lg:hidden">
            <Logo />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#087fc0]">
              Bienvenido
            </p>
            <h1 className="mt-3 text-balance text-4xl font-black leading-tight tracking-tight text-[#082d5c]">
              Crea tu cuenta
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#5d7188]">
              Regístrate gratis y empieza a encontrar la ayuda que necesitas.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {/* Nombre */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-bold text-[#082d5c]"
                >
                  Nombre
                </label>
                <div className="relative">
                  <UserRound
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#087fc0]"
                  />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    required
                    placeholder="Tu nombre"
                    className="h-13 w-full rounded-xl border border-[#d8e4ee] bg-white pl-12 pr-4 text-sm text-[#082d5c] outline-none transition placeholder:text-[#8293a6] focus:border-[#087fc0] focus:ring-4 focus:ring-[#087fc0]/15"
                  />
                </div>
              </div>

              {/* Apellido */}
              <div className="space-y-2">
                <label
                  htmlFor="lastName"
                  className="text-sm font-bold text-[#082d5c]"
                >
                  Apellido
                </label>
                <div className="relative">
                  <UserRound
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#087fc0]"
                  />
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    placeholder="Tu apellido"
                    className="h-13 w-full rounded-xl border border-[#d8e4ee] bg-white pl-12 pr-4 text-sm text-[#082d5c] outline-none transition placeholder:text-[#8293a6] focus:border-[#087fc0] focus:ring-4 focus:ring-[#087fc0]/15"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="register-email"
                  className="text-sm font-bold text-[#082d5c]"
                >
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#087fc0]"
                  />
                  <input
                    id="register-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="tu@correo.com"
                    className="h-13 w-full rounded-xl border border-[#d8e4ee] bg-white pl-12 pr-4 text-sm text-[#082d5c] outline-none transition placeholder:text-[#8293a6] focus:border-[#087fc0] focus:ring-4 focus:ring-[#087fc0]/15"
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="space-y-2">
                <label
                  htmlFor="register-password"
                  className="text-sm font-bold text-[#082d5c]"
                >
                  Contraseña
                </label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#087fc0]"
                  />
                  <input
                    id="register-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={10}
                    placeholder="Mínimo 10 caracteres"
                    className="h-13 w-full rounded-xl border border-[#d8e4ee] bg-white pl-12 pr-12 text-sm text-[#082d5c] outline-none transition placeholder:text-[#8293a6] focus:border-[#087fc0] focus:ring-4 focus:ring-[#087fc0]/15"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                    }
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8293a6] hover:text-[#082d5c]"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-5" />
                    ) : (
                      <Eye aria-hidden="true" className="size-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Términos */}
              <label className="flex items-start gap-2 text-xs leading-5 text-[#5d7188]">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 size-4 rounded border-[#cbd9e5] accent-[#f5ab00]"
                />{" "}
                Acepto los términos de uso y la política de privacidad.
              </label>

              {/* Mensajes de error / éxito */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}
              {success && (
                <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {success}
                </div>
              )}

              {/* Botón */}
              <button
                type="submit"
                disabled={loading}
                className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#082d5c] px-5 text-sm font-bold text-white shadow-[0_12px_24px_-12px_#082d5c] transition hover:-translate-y-0.5 hover:bg-[#0b3a73] focus:outline-none focus:ring-4 focus:ring-[#082d5c]/20 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Creando cuenta..." : "Crear mi cuenta"}
                {!loading && (
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

              <p className="text-center text-xs text-[#5d7188]">
                ¿Ya tienes una cuenta?{" "}
                <Link
                  to="/auth/signin"
                  className="font-bold text-[#087fc0] underline-offset-4 hover:underline"
                >
                  Inicia sesión
                </Link>
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

export { Logo };
