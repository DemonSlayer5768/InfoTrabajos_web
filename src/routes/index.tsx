import HomePage from "@/features/home/pages/HomePage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import AdminDashboardPage from "@/features/dashboard/pages/AdminPage";
import ClientDashboardPage from "@/features/dashboard/pages/ClientPage";
import WorkerDashboardPage from "@/features/dashboard/pages/WorkerPage";

export const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/auth/signin", element: <LoginPage /> },
  { path: "/auth/register", element: <RegisterPage /> },
  { path: "/dashboard/admin", element: <AdminDashboardPage /> },
  { path: "/dashboard/client", element: <ClientDashboardPage /> },
  { path: "/dashboard/worker", element: <WorkerDashboardPage /> },
];
