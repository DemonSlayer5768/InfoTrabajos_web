import { useRegister } from "@/features/auth/hooks/useRegister";
import RegisterView from "@/features/auth/pages/RegisterView";

export default function RegisterPage() {
  const registration = useRegister();
  return <RegisterView {...registration} />;
}
