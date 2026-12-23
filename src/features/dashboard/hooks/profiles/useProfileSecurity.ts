import { useState } from "react";

export type PasswordField = "current" | "new" | "confirmation";

export function useProfileSecurity() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirmation: "",
  });

  function updatePassword(field: PasswordField, value: string) {
    setPasswords((current) => ({ ...current, [field]: value }));
  }

  return {
    showCurrentPassword,
    toggleCurrentPassword: () =>
      setShowCurrentPassword((current) => !current),
    passwords,
    updatePassword,
  };
}

export type ProfileSecurityController = ReturnType<typeof useProfileSecurity>;
