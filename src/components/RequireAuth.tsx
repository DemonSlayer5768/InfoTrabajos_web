import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import type { Me } from "@/hooks/useAuth";
import type { Role } from "@/api/types";

export function RequireAuth({
  children,
  roles,
}: {
  children: (user: Me) => React.ReactNode;
  roles?: Role[];
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, error } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth/login", {
        replace: true,
        state: { from: location.pathname },
      });
    } else if (!loading && user && roles && !user.roles.some((role) => roles.includes(role))) {
      const destination = user.roles.includes("ADMIN")
        ? "/dashboard/admin"
        : user.roles.includes("WORKER") && !user.roles.includes("CLIENT")
          ? "/dashboard/worker"
          : user.roles.includes("CLIENT")
            ? "/dashboard/client"
            : "/auth/login";
      navigate(destination, { replace: true });
    }
  }, [loading, user, navigate, location.pathname, roles]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-text-muted">
        Cargando...
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-danger">
        {error}
      </div>
    );
  }

  if (!user) return null;
  if (roles && !user.roles.some((role) => roles.includes(role))) return null;

  return <>{children(user)}</>;
}
