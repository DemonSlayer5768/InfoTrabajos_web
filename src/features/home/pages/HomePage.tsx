"use client";
import "@styles/home.css";
import { Link } from "react-router-dom";

import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CircleCheck,
  Hammer,
  MapPin,
  Menu,
  Paintbrush,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LogoInfoTrabajos } from "@/components/ui/LogoInfoTrabajos";

const categories = [
  { name: "Plomería", icon: Wrench },
  { name: "Electricidad", icon: Zap },
  { name: "Pintura", icon: Paintbrush },
  { name: "Limpieza", icon: Sparkles },
  { name: "Carpintería", icon: Hammer },
  { name: "Jardinería", icon: BriefcaseBusiness },
];

const stats = [
  { value: "+10,000", label: "personas registradas", icon: Users },
  { value: "+5,000", label: "profesionales activos", icon: BriefcaseBusiness },
  { value: "+15,000", label: "servicios completados", icon: CircleCheck },
  { value: "4.8/5", label: "calificación promedio", icon: Star },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");

  return (
    <main className="min-h-screen overflow-hidden bg-bg text-text">
      <header className="relative z-20 border-b border-border/70 bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <LogoInfoTrabajos />
          <nav
            className="hidden items-center gap-8 text-sm font-semibold text-text-muted xl:flex"
            aria-label="Navegación principal"
          >
            <a className="nav-link active" href="#inicio">
              Inicio
            </a>
            <a className="nav-link" href="#como-funciona">
              Cómo funciona
            </a>
            <a className="nav-link" href="#categorias">
              Buscar servicios
            </a>
            <a className="nav-link" href="#profesionales">
              Para profesionales
            </a>
            <a className="nav-link" href="#confianza">
              Blog
            </a>
            <a className="nav-link" href="#contacto">
              Contacto
            </a>

            <ThemeToggle />
          </nav>
          <div className="hidden items-center gap-4 xl:flex">
            <Link to="/auth/login">
              <button className="cursor-pointer text-sm font-bold text-text transition-colors hover:text-primary-hover">
                Iniciar sesión
              </button>
            </Link>
            <Link to="/auth/register">
              <button className="cursor-pointer rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:bg-primary-hover">
                Regístrate
              </button>
            </Link>
          </div>
          <button
            className="rounded-lg p-2 text-primary xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <nav
            aria-label="Menú móvil"
            className="absolute right-0 top-full z-30 flex w-64 max-w-[calc(100vw-2.5rem)] flex-col gap-5 border-t border-border/50 bg-bg/95 px-5 py-6 shadow-2xl shadow-black/10 backdrop-blur-xl xl:hidden"
          >
            {/* Tema */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Apariencia
              </span>
              <ThemeToggle />
            </div>

            {/* Navegación */}
            <div className="flex flex-col gap-1">
              <a
                href="#como-funciona"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-text transition-colors hover:bg-surface-2 hover:text-primary"
              >
                Cómo funciona
              </a>

              <a
                href="#categorias"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-text transition-colors hover:bg-surface-2 hover:text-primary"
              >
                Buscar servicios
              </a>

              <a
                href="#profesionales"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-text transition-colors hover:bg-surface-2 hover:text-primary"
              >
                Para profesionales
              </a>

              <a
                href="#contacto"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-text transition-colors hover:bg-surface-2 hover:text-primary"
              >
                Contacto
              </a>
            </div>

            {/* Autenticación */}
            <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
              <Link
                to="/auth/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-center text-sm font-semibold text-text transition-colors hover:bg-surface-2"
              >
                Iniciar sesión
              </Link>

              <Link
                to="/auth/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-primary px-5 py-3 text-center text-sm font-bold text-primary-foreground transition-all hover:bg-primary-hover active:scale-[0.98]"
              >
                Crear una cuenta
              </Link>
            </div>
          </nav>
        )}
      </header>

      <section id="inicio" className="hero-section relative">
        <div className="hero-grid" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:pb-28 lg:pt-24">
          <div className="relative z-10">
            <div className="eyebrow">
              <Sparkles size={15} /> La forma más simple de resolverlo
            </div>
            <h1 className="mt-6 max-w-2xl text-balance text-5xl font-black leading-[0.98] tracking-[-0.055em] text-primary sm:text-6xl lg:text-7xl">
              Encuentra ayuda.
              <br />
              <span className="text-warning">Haz que pase.</span>
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-text-muted">
              Conecta con profesionales verificados para cualquier tarea, grande
              o pequeña. Cotiza, compara y elige con total confianza.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#buscar" className="button-primary">
                <Search size={19} /> Buscar un servicio <ArrowRight size={17} />
              </a>
              <a href="#profesionales" className="button-secondary">
                <BriefcaseBusiness size={18} className="text-white " />
                <span className="text-text hover:text-primary-hover">
                  Ofrecer mis servicios
                </span>
              </a>
            </div>
            <div className="mt-9 flex items-center gap-3 text-sm text-text-muted">
              <div className="avatar-stack">
                <span>LM</span>
                <span>CR</span>
                <span>AG</span>
                <span>+</span>
              </div>
              <div>
                <strong className="block text-text">
                  Más de 10,000 personas ya confían
                </strong>
                <span className="flex items-center gap-1">
                  <span className="stars">★★★★★</span> 4.8 de 5
                </span>
              </div>
            </div>
          </div>
          <div className="relative min-h-107.5 lg:min-h-132.5">
            <div className="hero-orb orb-one" />
            <div className="hero-orb orb-two" />
            <div className="hero-illustration">
              <div className="person-head" />
              <div className="person-body">
                <div className="shirt-line" />
                <div className="tool">W</div>
              </div>
              <div className="person-arm" />
            </div>
            <div className="floating-card card-rating">
              <div className="mini-avatar">MG</div>
              <div>
                <strong>María G.</strong>
                <div className="stars text-xs">★★★★★</div>
                <span>Excelente servicio</span>
              </div>
            </div>
            <div className="floating-card card-job">
              <div className="job-icon">
                <Wrench size={19} />
              </div>
              <div>
                <strong>Trabajo completado</strong>
                <span>Instalación de luminaria</span>
                <div className="flex items-center gap-1 text-xs font-bold text-success">
                  <Check size={13} /> Verificado
                </div>
              </div>
            </div>
            <div className="floating-pill">
              <ShieldCheck size={16} /> Profesionales verificados
            </div>
          </div>
        </div>
        <div
          id="buscar"
          className="search-panel mx-auto max-w-6xl px-5 lg:px-8"
        >
          <div className="flex flex-col gap-5 rounded-2xl bg-surface p-5 shadow-2xl shadow-primary/10 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-warning">
                  Empieza aquí
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-primary">
                  ¿Qué necesitas resolver?
                </h2>
              </div>
              <div className="hidden items-center gap-2 text-sm text-text-muted sm:flex">
                <ShieldCheck size={18} className="text-success" /> Sin
                compromisos
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
              <label className="search-field">
                <Search size={19} />
                <input
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  placeholder="Ej. Reparar una fuga"
                  aria-label="Servicio que necesitas"
                />
              </label>
              <label className="search-field">
                <MapPin size={19} />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Tu ubicación"
                  aria-label="Tu ubicación"
                />
              </label>
              <button
                className="button-primary justify-center"
                onClick={() => alert("Función de búsqueda no implementada")}
              >
                Buscar ahora <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="categorias"
        className="mx-auto max-w-7xl px-5 pb-20 pt-32 lg:px-8 lg:py-28"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="section-kicker">Encuentra lo que buscas</p>
            <h2 className="section-title">Servicios para cada momento</h2>
          </div>
          <a
            href="#buscar"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-hover"
          >
            Ver todos los servicios <ArrowRight size={16} />
          </a>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map(({ name, icon: Icon }) => (
            <a href="#buscar" className="category-card" key={name}>
              <Icon size={27} strokeWidth={1.8} />
              <span>{name}</span>
              <ArrowRight size={15} className="category-arrow" />
            </a>
          ))}
        </div>
      </section>

      <section id="confianza" className="stats-section">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {stats.map(({ value, label, icon: Icon }) => (
            <div className="stat" key={label}>
              <Icon size={25} className="text-warning" />
              <div>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="como-funciona"
        className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:px-8 lg:py-28"
      >
        <div>
          <p className="section-kicker">Simple y transparente</p>
          <h2 className="section-title">
            Resolverlo es más fácil de lo que imaginas.
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-text-muted">
            Te acompañamos en cada paso para que encuentres a la persona ideal
            para tu proyecto.
          </p>
          <a href="#buscar" className="button-primary mt-8 inline-flex">
            Comenzar ahora <ArrowRight size={17} />
          </a>
        </div>
        <div className="steps-list">
          <div className="step">
            <span className="step-number">01</span>
            <div>
              <h3>Cuéntanos qué necesitas</h3>
              <p>
                Describe tu tarea y dinos dónde la necesitas. Solo toma un
                minuto.
              </p>
            </div>
          </div>
          <div className="step">
            <span className="step-number">02</span>
            <div>
              <h3>Compara tus opciones</h3>
              <p>
                Recibe propuestas de profesionales verificados y revisa sus
                calificaciones.
              </p>
            </div>
          </div>
          <div className="step">
            <span className="step-number">03</span>
            <div>
              <h3>Elige con confianza</h3>
              <p>
                Habla directamente, acuerda los detalles y disfruta el
                resultado.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="profesionales"
        className="mx-5 mb-20 rounded-3xl bg-primary px-6 py-14 text-primary-foreground sm:px-12 lg:mx-auto lg:max-w-7xl lg:py-20"
      >
        <div className="flex flex-col justify-between gap-9 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-warning">
              Tu talento tiene espacio
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              Convierte lo que sabes hacer en nuevas oportunidades.
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-primary-foreground/70">
              Únete a miles de profesionales que ya están consiguiendo más
              clientes y haciendo crecer su negocio.
            </p>
          </div>
          <a
            href="#contacto"
            className="button-accent shrink-0"
            onClick={() => alert("Función de contacto no implementada")}
          >
            Quiero ofrecer mis servicios <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <footer id="contacto" className="border-t border-border bg-surface-2">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span className="font-bold text-text">
            Info<span className="text-warning">Trabajos</span>
          </span>
          <span>Conectamos talento con oportunidades.</span>
          <span>© 2026 InfoTrabajos</span>
        </div>
      </footer>
    </main>
  );
}
