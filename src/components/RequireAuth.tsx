import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, type Me } from "@/hooks/useAuth";

export function RequireAuth({
  children,
}: {
  children: (user: Me) => React.ReactNode;
}) {
  const navigate = useNavigate();
  const { user, loading, error } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth/login", { replace: true });
    }
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-text-muted">
        Cargando...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-danger">
        {error}
      </div>
    );
  }

  if (!user) return null;

  return <>{children(user)}</>;
}
