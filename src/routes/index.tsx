import HomePage from "@/features/home/pages/HomePage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import VerifyEmailPage from "@/features/auth/pages/VerifyEmailPage";
import AdminDashboardPage from "@/features/dashboard/pages/AdminPage";
import ClientDashboardPage from "@/features/dashboard/pages/ClientPage";
import WorkerDashboardPage from "@/features/dashboard/pages/WorkerPage";
import { ProfilePage } from "@/features/dashboard/pages/ProfilePage";

export const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/auth/login", element: <LoginPage /> },
  { path: "/auth/register", element: <RegisterPage /> },
  { path: "/verify-email", element: <VerifyEmailPage /> },
  { path: "/dashboard/admin", element: <AdminDashboardPage /> },
  { path: "/dashboard/client", element: <ClientDashboardPage /> },
  { path: "/dashboard/worker", element: <WorkerDashboardPage /> },
  { path: "/dashboard/profile", element: <ProfilePage /> },
];
