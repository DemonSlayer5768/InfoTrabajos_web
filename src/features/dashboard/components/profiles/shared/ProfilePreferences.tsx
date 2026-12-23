import { useEffect, useState } from "react";
import { Bell, Save, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import type { ProfilePreferencesController } from "@/features/dashboard/hooks/profiles/useProfilePreferences";
import { useTheme } from "@/hooks/useTheme";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function PreferenceRow({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
  disabled,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled: boolean;
}) {
  return (
    <div className="preference-row">
      <div className="preference-icon">
        <Icon size={17} />
      </div>
      <div className="preference-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        className={`switch ${checked ? "on" : ""}`}
        onClick={() => onChange(!checked)}
        disabled={disabled}
      >
        <span />
      </button>
    </div>
  );
}

export function Preferences({
  preferences,
  setPreference,
  setTheme,
  loading,
  saving,
  error,
  dirty,
  saved,
  save,
}: ProfilePreferencesController) {
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const { theme, toggle } = useTheme();
  const themeValue =
    preferences.theme ?? (theme === "light" ? "LIGHT" : "DARK");
  const savedTheme =
    preferences.theme === "LIGHT"
      ? "light"
      : preferences.theme === "DARK"
        ? "dark"
        : null;

  useEffect(() => {
    if (savedTheme && savedTheme !== theme) toggle();
  }, [savedTheme, theme, toggle]);

  async function handleSave() {
    if (await save()) {
      setSavedMessage("Se guardaron tus preferencias.");
    }
  }

  return (
    <section className="content-section">
      <div className="section-title-row">
        <div>
          <h2>Preferencias</h2>
          <p>
            Personaliza cómo quieres recibir información y usar la plataforma.
          </p>
        </div>
        <span className="section-step">
          05 <span>/ 05</span>
        </span>
      </div>
      <div className="form-card preferences-card">
        <div className="preference-group">
          <div className="preference-group-title">
            <Bell size={16} />
            <span>Notificaciones</span>
          </div>
          <PreferenceRow
            icon={Bell}
            title="Notificaciones por correo"
            description="Recibe novedades y actualizaciones importantes."
            checked={preferences.emailNotifications}
            onChange={(checked) => setPreference("emailNotifications", checked)}
            disabled={loading || saving}
          />
          <PreferenceRow
            icon={Bell}
            title="Notificaciones en la plataforma"
            description="Alertas sobre mensajes y actividad de tu cuenta."
            checked={preferences.platformNotifications}
            onChange={(checked) =>
              setPreference("platformNotifications", checked)
            }
            disabled={loading || saving}
          />
        </div>
        <div className="preference-group">
          <div className="preference-group-title">
            <ShieldCheck size={16} />
            <span>Privacidad</span>
          </div>
          <PreferenceRow
            icon={UserRound}
            title="Mostrar mi perfil en búsquedas"
            description="Permite que otros usuarios encuentren tu perfil."
            checked={preferences.searchableProfile}
            onChange={(checked) => setPreference("searchableProfile", checked)}
            disabled={loading || saving}
          />
        </div>
        <div className="preference-group">
          <div className="preference-group-title">
            <Sparkles size={16} />
            <span>Apariencia</span>
          </div>
          <div className="appearance-row">
            <div>
              <strong>Tema de la aplicación: </strong>
              <span>{themeValue} </span>
              {/* <span>Elige cómo se ve InfoTrabajos en tu dispositivo.</span> */}
            </div>

            <ThemeToggle
              theme={themeValue}
              onChange={(nextTheme) => {
                setTheme(nextTheme);
                if ((nextTheme === "LIGHT") !== (theme === "light")) toggle();
              }}
              disabled={loading || saving}
            />
          </div>
        </div>
      </div>
      <div className="form-footer preferences-footer">
        <span className="field-hint">
          {loading
            ? "Cargando preferencias..."
            : (error ??
              (saved
                ? "Preferencias guardadas."
                : dirty
                  ? "Tienes cambios sin guardar."
                  : "Preferencias actualizadas."))}
        </span>
        <button
          className="button-primary"
          type="button"
          onClick={handleSave}
          disabled={!dirty || loading || saving}
        >
          <Save size={15} /> {saving ? "Guardando..." : "Guardar preferencias"}
        </button>
      </div>
      <Dialog
        open={savedMessage !== null}
        title="Preferencias actualizadas"
        message={savedMessage ?? ""}
        onClose={() => setSavedMessage(null)}
      />
    </section>
  );
}
