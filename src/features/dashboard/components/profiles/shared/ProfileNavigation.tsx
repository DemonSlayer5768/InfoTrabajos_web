import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  CircleHelp,
  LockKeyhole,
  MapPin,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ProfileSection } from "@/features/dashboard/types/profile";

const sections: { id: ProfileSection; label: string; icon: LucideIcon }[] = [
  { id: "personal", label: "Información personal", icon: UserRound },
  { id: "addresses", label: "Direcciones", icon: MapPin },
  {
    id: "professional",
    label: "Información profesional",
    icon: BriefcaseBusiness,
  },
  { id: "security", label: "Seguridad", icon: LockKeyhole },
  { id: "preferences", label: "Preferencias", icon: SlidersHorizontal },
];

export function ProfileNavigation({
  active,
  onChange,
  worker,
}: {
  active: ProfileSection;
  onChange: (section: ProfileSection) => void;
  worker: boolean;
}) {
  const visibleSections = sections.filter(
    (section) => worker || section.id !== "professional",
  );
  return (
    <nav className="profile-nav" aria-label="Secciones del perfil">
      {visibleSections.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          className={`nav-item ${active === id ? "active" : ""}`}
          onClick={() => onChange(id)}
          aria-current={active === id ? "page" : undefined}
        >
          <Icon size={17} strokeWidth={1.8} />
          <span>{label}</span>
          {active === id && <ArrowRight className="nav-arrow" size={15} />}
        </button>
      ))}
      <div className="nav-help">
        <div className="help-icon">
          <CircleHelp size={17} />
        </div>
        <div>
          <strong>¿Necesitas ayuda?</strong>
          <span>Visita nuestro centro de ayuda</span>
        </div>
        <ArrowDown size={14} />
      </div>
    </nav>
  );
}
