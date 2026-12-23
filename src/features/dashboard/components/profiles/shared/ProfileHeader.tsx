import { CheckCircle2, ImagePlus } from "lucide-react";
import type { Profile } from "@/features/dashboard/types/profile";
import type { Role } from "@/api/types";

const roleLabels: Record<Role, string> = {
  ADMIN: "Administrador",
  WORKER: "Profesional",
  CLIENT: "Cliente",
};

export function ProfileHeader({
  profile,
  roles,
}: {
  profile: Profile;
  roles: Role[];
}) {
  const uniqueRoles = [...new Set(roles)];

  return (
    <header className="profile-heading">
      <div className="profile-identity">
        <div className="avatar-wrap">
          <img
            src={profile.profileImage || "/public/user.jpg"}
            alt={`Foto de perfil de ${profile.firstName} ${profile.lastName}`}
            className="profile-avatar"
          />
          <button
            className="avatar-edit"
            aria-label="Cambiar foto de perfil"
            title="Cambiar foto de perfil"
          >
            <ImagePlus size={15} />
          </button>
        </div>
        <div className="identity-copy">
          <div className="identity-name">
            {profile.firstName} {profile.lastName}
          </div>
          <div className="identity-email">{profile.email}</div>
          <div className="identity-tags">
            {uniqueRoles.map((role) => (
              <span className="role-badge" key={role}>
                {roleLabels[role]}
              </span>
            ))}
            {profile.emailVerified && (
              <span className="verified">
                <CheckCircle2 size={13} /> Correo verificado
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
