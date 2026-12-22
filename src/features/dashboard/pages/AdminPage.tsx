import { RequireAuth } from "@/components/RequireAuth";
import DashboardLayout from "@/features/dashboard/components/layout/DashboardLayout";

export default function DashboardAdmin() {
  return (
    <RequireAuth roles={["ADMIN"]}>
      {(user) => (
        <DashboardLayout role="admin" user={user}>
          <div className="mx-auto max-w-7xl px-5 py-8 text-text sm:px-8 lg:px-10">
            <h1 className="text-2xl font-bold">
              Dashboard de administración
            </h1>
            <p className="mt-3 text-text-muted">
              Esta sección es un placeholder. Las herramientas de administración
              aún no están disponibles.
            </p>
          </div>
        </DashboardLayout>
      )}
    </RequireAuth>
  );
}
