import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  Phone,
} from "lucide-react";

import { registerUser } from "@/api/auth";

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2"
      aria-label="InfoTrabajos, inicio"
    >
      <span className="relative flex size-10 rotate-[-7deg] items-center justify-center rounded-xl bg-warning shadow-md shadow-border" />
      <span className="text-xl font-black tracking-tight text-text">
        Info<span className="text-warning">Trabajos</span>
      </span>
    </Link>
  );
}

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [intent, setIntent] = useState<"CLIENT" | "WORKER" | "BOTH">("CLIENT");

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
      phone: formData.get("phone") as string,
      intent, // "CLIENT" | "WORKER" | "BOTH"
    };

    try {
      const result = await registerUser(data);
      const roles = result.user.roles;
      const isWorker = roles.includes("WORKER");
      const isClient = roles.includes("CLIENT");

      form.reset();
      // console.log("Respuesta:", result);

      // guardar el token:
      localStorage.setItem("accessToken", result.accessToken);
      localStorage.setItem("refreshToken", result.refreshToken);

      setSuccess("Cuenta creada correctamente");

      if (isWorker && !isClient) {
        navigate("/dashboard/worker");
      } else if (isClient && !isWorker) {
        navigate("/dashboard/client");
      } else {
        // BOTH: elige uno por defecto, o muestra un selector de modo
        navigate("/dashboard/client"); // o "/dashboard/client" de manera predeterminada
      }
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
    <main className="min-h-screen bg-bg px-0 py-0 sm:px-6 sm:py-6 lg:px-10 lg:py-10">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl overflow-hidden bg-surface shadow-2xl shadow-primary/15 sm:rounded-4xl">
        {/* Lado izquierdo (ilustración) */}
        <section className="relative hidden min-h-162.5 overflow-hidden bg-surface-2 lg:flex lg:w-[50%] lg:flex-col lg:justify-between lg:p-10">
          <div className="auth-grid absolute inset-0 opacity-50" />
          <div className="relative z-10">
            <Logo />
          </div>
          <div className="relative z-10 max-w-lg pb-4">
            <div className="mb-5 inline-flex rounded-full border border-warning bg-warning/10 px-4 py-2 text-xs font-bold text-text">
              Únete a la comunidad
            </div>
            <h2 className="text-balance text-5xl font-black leading-[.98] tracking-tight text-text xl:text-6xl">
              Haz que tus
              <br />
              <span className="text-warning">ideas pasen.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-text-muted">
              Crea tu cuenta y conecta con personas que pueden ayudarte a
              resolver cualquier tarea.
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

        {/* Formulario */}
        <section className="flex w-full flex-col justify-center bg-surface px-6 py-10 sm:px-12 lg:w-[50%] lg:px-20 xl:px-24">
          <div className="mb-12 lg:hidden">
            <Logo />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
              Bienvenido
            </p>
            <h1 className="mt-3 text-balance text-4xl font-black leading-tight tracking-tight text-text">
              Crea tu cuenta
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-text-muted">
              Regístrate gratis y empieza a encontrar la ayuda que necesitas.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {/* Nombre */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold text-text">
                  Nombre
                </label>
                <div className="relative">
                  <UserRound
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
                  />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    required
                    placeholder="Tu nombre"
                    className="h-13 w-full rounded-xl border border-border bg-surface pl-12 pr-4 text-sm text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>

              {/* Apellido */}
              <div className="space-y-2">
                <label
                  htmlFor="lastName"
                  className="text-sm font-bold text-text"
                >
                  Apellido
                </label>
                <div className="relative">
                  <UserRound
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
                  />
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    placeholder="Tu apellido"
                    className="h-13 w-full rounded-xl border border-border bg-surface pl-12 pr-4 text-sm text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="register-email"
                  className="text-sm font-bold text-text"
                >
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
                  />
                  <input
                    id="register-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="tu@correo.com"
                    className="h-13 w-full rounded-xl border border-border bg-surface pl-12 pr-4 text-sm text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>
              {/* Teléfono */}
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-bold text-text">
                  Teléfono
                </label>
                <div className="relative">
                  <Phone
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
                  />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="Tu número de teléfono"
                    className="h-13 w-full rounded-xl border border-border bg-surface pl-12 pr-4 text-sm text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="space-y-2">
                <label
                  htmlFor="register-password"
                  className="text-sm font-bold text-text"
                >
                  Contraseña
                </label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
                  />
                  <input
                    id="register-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={10}
                    placeholder="Mínimo 10 caracteres"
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

              {/* Intención */}
              <fieldset className="space-y-2">
                <legend className="text-sm font-bold text-text">
                  ¿Qué quieres hacer primero?
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    {
                      value: "CLIENT",
                      title: "Buscar ayuda",
                      desc: "Contratar servicios",
                    },
                    {
                      value: "WORKER",
                      title: "Ofrecer servicios",
                      desc: "Trabajar y ganar",
                    },
                    {
                      value: "BOTH",
                      title: "Ambos",
                      desc: "Contratar y ofrecer",
                    },
                  ].map((option) => {
                    const active = intent === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`cursor-pointer rounded-xl border p-3 transition ${
                          active
                            ? "border-primary bg-primary/10 ring-4 ring-primary/15"
                            : "border-border bg-surface hover:border-primary/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="intent"
                          value={option.value}
                          checked={active}
                          onChange={() =>
                            setIntent(option.value as typeof intent)
                          }
                          className="sr-only"
                        />
                        <span className="block text-sm font-bold text-text">
                          {option.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-text-muted">
                          {option.desc}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Términos */}
              <label className="flex items-start gap-2 text-xs leading-5 text-text-muted">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 size-4 rounded border-border accent-primary"
                />{" "}
                Acepto los términos de uso y la política de privacidad.
              </label>

              {/* Mensajes de error / éxito */}
              {error && (
                <div className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                  {error}
                </div>
              )}
              {success && (
                <div className="rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
                  {success}
                </div>
              )}

              {/* Botón */}
              <button
                type="submit"
                disabled={loading}
                className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover focus:outline-none focus:ring-4 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Creando cuenta..." : "Crear mi cuenta"}
                {!loading && (
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

              <p className="text-center text-xs text-text-muted">
                ¿Ya tienes una cuenta?{" "}
                <Link
                  to="/auth/signin"
                  className="font-bold text-primary underline-offset-4 hover:underline"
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
