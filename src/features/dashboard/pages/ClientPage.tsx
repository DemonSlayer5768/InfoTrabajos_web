import { useState } from "react";
import {
  Bell,
  CheckCircle2,
  ChevronDown,
  FileText,
  Heart,
  Menu,
  MoreHorizontal,
  Search,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Sidebar from "@/components/Dashboards/SideBarClient";
import { RequireAuth } from "@/components/RequireAuth";
import type { Me } from "@/hooks/useAuth";
import { logout } from "@/api/auth";

const serviceRequests = [
  {
    provider: "Carlos Fernández",
    service: "Reparación de cañería",
    date: "Solicitado hace 2 días",
    status: "En camino",
    color: "bg-warning/10 text-warning",
    initials: "CF",
  },
  {
    provider: "ElectroHogar",
    service: "Instalación eléctrica",
    date: "Visita confirmada para mañana",
    status: "Confirmado",
    color: "bg-success/10 text-success",
    initials: "EH",
  },
  {
    provider: "Pinturas del Sur",
    service: "Pintura de interiores",
    date: "Presupuesto recibido",
    status: "Por revisar",
    color: "bg-surface-2 text-text-muted",
    initials: "PS",
  },
];

const recommended = [
  {
    company: "Soluciones Gas",
    role: "Revisión de calefón",
    meta: "Desde $18.000 · 4.9 estrellas",
    logo: "SG",
    tone: "bg-info/10 text-info",
  },
  {
    company: "Hogar en Orden",
    role: "Limpieza profunda",
    meta: "Desde $12.500 · Disponible hoy",
    logo: "HO",
    tone: "bg-primary/10 text-primary",
  },
];

function initialsFromName(name: string, lastName?: string) {
  const a = name?.trim().charAt(0).toUpperCase() ?? "";
  const b = lastName?.trim().charAt(0).toUpperCase() ?? "";
  return `${a}${b}` || "U";
}

export default function DashboardClient() {
  return (
    <RequireAuth>
      {(user) => <DashboardClientContent user={user} />}
    </RequireAuth>
  );
}

function DashboardClientContent({ user }: { user: Me }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  async function handleLogout() {
    await logout();
    navigate("/auth/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      {menuOpen && (
        <button
          className="fixed inset-0 z-20 bg-text/20 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Cerrar menú"
        />
      )}
      <div className="flex min-h-screen">
        <Sidebar open={menuOpen} close={() => setMenuOpen(false)} />
        <main className="min-w-0 flex-1">
          <header className="flex h-19 items-center justify-between border-b border-border bg-surface px-5 sm:px-8 lg:px-10">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-xl p-2 text-text-muted hover:bg-surface-2 lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu size={21} />
            </button>
            <div className="relative hidden max-w-sm flex-1 sm:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-subtle"
                size={17}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar servicios..."
                className="h-10 w-full rounded-xl bg-surface-2 pl-10 pr-4 text-sm text-text outline-none ring-primary/20 placeholder:text-text-subtle focus:ring-2"
              />
            </div>
            <div className="ml-auto flex items-center gap-4">
              <button
                className="relative rounded-xl p-2 text-text-muted hover:bg-surface-2"
                aria-label="Notificaciones"
              >
                <Bell size={19} />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-surface" />
              </button>
              <div className="h-8 w-px bg-border" />
              <button className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {initialsFromName(user.name, user.lastName)}
                </div>
                <span className="hidden text-sm font-semibold text-text sm:block">
                  {user.name} {user.lastName}
                </span>
                <ChevronDown size={15} className="text-text-subtle" />
              </button>
              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-text-muted hover:text-text"
              >
                Cerrar sesión
              </button>
            </div>
          </header>
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
            <section
              id="inicio"
              className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
            >
              <div>
                <p className="mb-2 text-sm font-medium text-text-muted">
                  Tu espacio de servicios
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-text">
                  Hola, {user.name}
                </h1>
                <p className="mt-2 text-sm text-text-muted">
                  Encontrá profesionales confiables para resolver lo que
                  necesitás.
                </p>
              </div>
              <button className="flex w-fit items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 hover:bg-primary-hover">
                <Search size={17} /> Contratar un servicio
              </button>
            </section>
            <section className="grid gap-4 sm:grid-cols-3">
              <Stat
                icon={<FileText size={18} />}
                label="Servicios contratados"
                value="3"
                note="1 en curso"
              />
              <Stat
                icon={<Heart size={18} />}
                label="Profesionales guardados"
                value="12"
                note="Ver guardados"
              />
              <Stat
                icon={<CheckCircle2 size={18} />}
                label="Solicitudes abiertas"
                value="2"
                note="Ver solicitudes"
              />
            </section>
            <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
              <section
                id="servicios"
                className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-text">Mis servicios</h2>
                    <p className="mt-1 text-xs text-text-muted">
                      Seguí tus contrataciones y solicitudes
                    </p>
                  </div>
                  <a
                    href="#servicios"
                    className="text-xs font-bold text-primary hover:text-primary-hover"
                  >
                    Ver todos
                  </a>
                </div>
                <div className="divide-y divide-border">
                  {serviceRequests.map((item) => (
                    <div
                      className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                      key={item.provider}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-xs font-bold text-text-muted">
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-text">
                            {item.service}
                          </p>
                          <p className="mt-1 text-xs text-text-muted">
                            {item.provider} · {item.date}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${item.color}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
              <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <div className="mb-5 flex items-start justify-between">
                  <div>
                    <h2 className="font-bold text-text">
                      Profesionales recomendados
                    </h2>
                    <p className="mt-1 text-xs text-text-muted">
                      Opciones cerca tuyo para lo que necesitás
                    </p>
                  </div>
                  <Sparkles size={19} className="text-primary" />
                </div>
                <div className="space-y-4">
                  {recommended.map((item) => (
                    <div className="flex items-center gap-3" key={item.company}>
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${item.tone}`}
                      >
                        {item.logo}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-text">
                          {item.role}
                        </p>
                        <p className="mt-1 truncate text-xs text-text-muted">
                          {item.company} · {item.meta}
                        </p>
                      </div>
                      <button
                        className="rounded-lg p-2 text-text-subtle hover:bg-surface-2"
                        aria-label={`Más opciones para ${item.role}`}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  ))}
                </div>
                <button className="mt-5 w-full rounded-xl border border-border py-2.5 text-xs font-bold text-text-muted hover:bg-surface-2">
                  Explorar profesionales
                </button>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  note,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </span>
        <span className="text-xs font-semibold text-success">{note}</span>
      </div>
      <p className="text-2xl font-bold text-text">{value}</p>
      <p className="mt-1 text-xs font-medium text-text-muted">{label}</p>
    </div>
  );
}
