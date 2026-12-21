import useVerifyEmail from "@/hooks/useVerifyEmail";
import VerifyEmailView from "./VerifyEmailView";

export default function VerifyEmailPage() {
  const verification = useVerifyEmail();

  return <VerifyEmailView {...verification} />;
}
