import { useState } from "react";
import "@styles/ProfilePage.css";

import { RequireAuth } from "@/components/RequireAuth";
import { Addresses } from "@/features/dashboard/components/profiles/client/ClientAddresses";
import { PersonalInformation } from "@/features/dashboard/components/profiles/shared/PersonalInformation";
import { Preferences } from "@/features/dashboard/components/profiles/shared/ProfilePreferences";
import { ProfessionalInformation } from "@/features/dashboard/components/profiles/worker/ProfessionalInformation";
import { Security } from "@/features/dashboard/components/profiles/shared/ProfileSecurity";
import { ProfileHeader } from "@/features/dashboard/components/profiles/shared/ProfileHeader";
import { ProfileNavigation } from "@/features/dashboard/components/profiles/shared/ProfileNavigation";
import { useClientAddresses } from "@/features/dashboard/hooks/profiles/useClientAddresses";
import { usePersonalInformation } from "@/features/dashboard/hooks/profiles/usePersonalInformation";
import { useProfilePreferences } from "@/features/dashboard/hooks/profiles/useProfilePreferences";
import { useProfileSecurity } from "@/features/dashboard/hooks/profiles/useProfileSecurity";
import { useWorkerAvailability } from "@/features/dashboard/hooks/profiles/useWorkerAvailability";
import type { ProfileSection } from "@/features/dashboard/types/profile";
import type { Me } from "@/hooks/useAuth";
import DashboardLayout from "@/features/dashboard/components/layout/DashboardLayout";

export function ProfilePage() {
  return (
    <RequireAuth roles={["ADMIN", "CLIENT", "WORKER"]}>
      {(user) => <ProfilePageContent user={user} />}
    </RequireAuth>
  );
}

function ProfilePageContent({ user }: { user: Me }) {
  const [active, setActive] = useState<ProfileSection>("personal");
  const {
    profile,
    updateField,
    dirty,
    saved,
    save,
    cancel,
    loading: personalLoading,
    saving: personalSaving,
    error: personalError,
  } = usePersonalInformation();
  const addresses = useClientAddresses();
  const preferences = useProfilePreferences();
  const security = useProfileSecurity();
  const workerAvailability = useWorkerAvailability();
  const roles =
    user.roleAssignments?.flatMap((assignment) =>
      assignment.roleName ? [assignment.roleName] : [],
    ) ?? user.roles;
  const worker = roles.includes("WORKER");
  const dashboardRole = roles.includes("ADMIN")
    ? "admin"
    : worker
      ? "worker"
      : "client";
  return (
    <DashboardLayout role={dashboardRole} user={user}>
      <div className="app-shell">
        <div className="workspace">
          <div className="page-container">
            <ProfileHeader profile={profile} roles={roles} />
            <div className="profile-layout">
              <ProfileNavigation
                active={active}
                onChange={setActive}
                worker={worker}
              />
              <div className="profile-content">
                {active === "personal" && (
                  <PersonalInformation
                    profile={profile}
                    updateField={updateField}
                    dirty={dirty}
                    onSave={save}
                    onCancel={cancel}
                    saved={saved}
                    loading={personalLoading}
                    saving={personalSaving}
                    error={personalError}
                  />
                )}
                {active === "addresses" && <Addresses {...addresses} />}
                {active === "professional" && worker && (
                  <ProfessionalInformation {...workerAvailability} />
                )}
                {active === "security" && <Security {...security} />}
                {active === "preferences" && <Preferences {...preferences} />}
              </div>
            </div>
            {/* <footer className="page-footer">
              <span>© 2025 InfoTrabajos</span>
              <a href="#">Privacidad</a>
              <a href="#">Términos de uso</a>
              <span className="footer-version">
                Hecho para conectar <span>●</span>
              </span>
            </footer> */}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
