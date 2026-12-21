import { useLogin } from "@/features/auth/hooks/useLogin";
import LoginView from "@/features/auth/pages/LoginView";

export default function LoginPage() {
  const login = useLogin();
  return <LoginView {...login} />;
}
