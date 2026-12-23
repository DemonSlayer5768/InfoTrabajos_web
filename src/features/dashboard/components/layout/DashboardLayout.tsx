import type { ReactNode } from "react";
import type { Role } from "@/api/types";
import type { Me } from "@/hooks/useAuth";
import AdminHeader from "@/features/dashboard/components/headers/AdminHeader";
import ClientHeader from "@/features/dashboard/components/headers/ClientHeader";
import WorkerHeader from "@/features/dashboard/components/headers/WorkerHeader";
import AdminSidebar from "@/features/dashboard/components/sidebars/AdminSidebar";
import ClientSidebar from "@/features/dashboard/components/sidebars/ClientSidebar";
import WorkerSidebar from "@/features/dashboard/components/sidebars/WorkerSidebar";
import { useDashboardControls } from "@/features/dashboard/hooks/useDashboardControls";
import { useNavigate } from "react-router-dom";

export type DashboardRole = Lowercase<Role>;

export default function DashboardLayout({
  role,
  user,
  children,
}: {
  role: DashboardRole;
  user: Me;
  children: ReactNode;
}) {
  const { menuOpen, setMenuOpen, query, setQuery, logoutError, handleLogout } =
    useDashboardControls();
  const headerProps = {
    user,
    query,
    setQuery,
    logoutError,
    onMenuOpen: () => setMenuOpen(true),
    onLogout: handleLogout,
  };
  const Header =
    role === "client"
      ? ClientHeader
      : role === "worker"
        ? WorkerHeader
        : AdminHeader;
  const Sidebar =
    role === "client"
      ? ClientSidebar
      : role === "worker"
        ? WorkerSidebar
        : AdminSidebar;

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
          <Header {...headerProps} />
          {children}
        </main>
      </div>
    </div>
  );
}
