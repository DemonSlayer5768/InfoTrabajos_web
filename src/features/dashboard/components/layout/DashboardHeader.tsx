import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";

import type { Me } from "@/hooks/useAuth";
import { useProfileMenu } from "@/features/dashboard/hooks/useProfileMenu";

export type DashboardHeaderProps = {
  user: Me;
  query: string;
  setQuery: (query: string) => void;
  logoutError: string;
  onMenuOpen: () => void;
  onLogout: () => void;
};

function initialsFromName(name: string, lastName?: string) {
  const first = name?.trim().charAt(0).toUpperCase() ?? "";
  const last = lastName?.trim().charAt(0).toUpperCase() ?? "";

  return `${first}${last}` || "U";
}

export default function DashboardHeader({
  user,
  query,
  setQuery,
  logoutError,
  onMenuOpen,
  onLogout,
}: DashboardHeaderProps) {
  const { isProfileOpen, setIsProfileOpen, profileRef } = useProfileMenu();

  return (
    <header className="flex h-19 items-center justify-between border-b border-border bg-surface px-5 sm:px-8 lg:px-10">
      {/* Menú móvil */}
      <button
        onClick={onMenuOpen}
        className="rounded-xl p-2 text-text-muted hover:bg-surface-2 lg:hidden"
        aria-label="Abrir menú"
      >
        <Menu size={21} />
      </button>

      {/* Buscador */}
      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-subtle"
          size={17}
        />

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar servicios..."
          className="h-10 w-full rounded-xl bg-surface-2 pl-10 pr-4 text-sm text-text outline-none ring-primary/20 placeholder:text-text-subtle focus:ring-2"
        />
      </div>

      {/* Acciones */}
      <div className="ml-auto flex items-center gap-4">
        {logoutError && (
          <span role="alert" className="text-xs text-danger">
            {logoutError}
          </span>
        )}

        {/* Notificaciones */}
        <button
          className="cursor-pointer relative rounded-xl p-2 text-text-muted hover:bg-surface-2"
          aria-label="Notificaciones"
        >
          <Bell size={19} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-surface" />
        </button>

        <div className="h-8 w-px bg-border" />

        {/* Perfil y menú desplegable */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
            className="cursor-pointer flex items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-surface-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              {initialsFromName(user.name, user.lastName)}
            </div>

            <span className="hidden text-sm font-semibold text-text sm:block">
              {user.name} {user.lastName}
            </span>

            <ChevronDown
              size={15}
              className={`text-text-subtle transition-transform duration-200 ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          {isProfileOpen && (
            <div
              role="menu"
              className=" absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-surface p-2 shadow-lg"
            >
              {/* Información del usuario */}
              <div className="border-b border-border px-3 py-3">
                <p className="text-sm font-semibold text-text">
                  {user.name} {user.lastName}
                </p>
                <p className="truncate text-xs text-text-muted">{user.email}</p>
              </div>

              {/* Opciones */}
              <div className="py-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-text-muted transition-colors hover:bg-surface-2 hover:text-text"
                >
                  <UserRound size={17} />
                  Mi perfil
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-text-muted transition-colors hover:bg-surface-2 hover:text-text"
                >
                  <Settings size={17} />
                  Configuración
                </button>
              </div>

              <div className="border-t border-border pt-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={onLogout}
                  className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-danger transition-colors hover:bg-danger/10"
                >
                  <LogOut size={17} />
                  Cerrar sesión
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
