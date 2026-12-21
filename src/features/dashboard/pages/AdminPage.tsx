import { RequireAuth } from "@/components/RequireAuth";

export default function DashboardAdmin() {
  return (
    <RequireAuth roles={["ADMIN"]}>
      {() => (
        <main className="min-h-screen bg-bg px-6 py-10 text-text">
          <h1 className="text-2xl font-bold">Dashboard de administración</h1>
          <p className="mt-3 text-text-muted">
            Esta sección es un placeholder. Las herramientas de administración
            aún no están disponibles.
          </p>
        </main>
      )}
    </RequireAuth>
  );
}
