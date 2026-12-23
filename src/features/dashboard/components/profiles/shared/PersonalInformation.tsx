import { useState } from "react";
import { ArrowRight, Save, ShieldCheck, UserRound } from "lucide-react";
import { Field } from "@/components/ui/Field";
import { Dialog } from "@/components/ui/Dialog";
import type { Profile, ProfileField } from "@/features/dashboard/types/profile";
import { DatePicker } from "@/components/ui/DatePicker";
import { usePhoneValidation } from "@/hooks/useValidatePhone";

export function PersonalInformation({
  profile,
  updateField,
  dirty,
  onSave,
  onCancel,
  saved,
  loading,
  saving,
  error,
}: {
  profile: Profile;
  updateField: (field: ProfileField, value: string) => void;
  dirty: boolean;
  onSave: () => Promise<boolean>;
  onCancel: () => void;
  saved: boolean;
  loading: boolean;
  saving: boolean;
  error: string | null;
}) {
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const phone = usePhoneValidation(profile.phone, (value) =>
    updateField("phone", value),
  );

  async function handleSave() {
    if (await onSave()) {
      setSavedMessage("Se guardó tu información personal.");
    }
  }

  return (
    <section className="content-section" aria-labelledby="personal-title">
      <div className="section-title-row">
        <div>
          <h2 id="personal-title">Información personal</h2>
          <p>Esta información ayuda a que las personas te conozcan mejor.</p>
        </div>
        <span className="section-step">
          01 <span>/ 05</span>
        </span>
      </div>
      <div className="form-card">
        <div className="form-card-head">
          <div className="form-icon">
            <UserRound size={17} />
          </div>
          <div>
            <h3>Datos personales</h3>
            <p>
              Los campos con <span className="required">*</span> son
              obligatorios.
            </p>
          </div>
        </div>
        <div className="form-grid">
          <Field
            label="Nombre"
            value={profile.firstName}
            onChange={(value) => updateField("firstName", value)}
            required
            placeholder="Tu nombre"
            disabled={loading || saving}
          />
          <Field
            label="Apellidos"
            value={profile.lastName}
            onChange={(value) => updateField("lastName", value)}
            required
            placeholder="Tus apellidos"
            disabled={loading || saving}
          />
          <Field
            label="Correo electrónico"
            value={profile.email}
            required
            type="email"
            disabled={loading || saving}
            hint={
              profile.emailVerified
                ? "Tu correo está verificado."
                : "Tu correo aún no está verificado."
            }
          />
          <Field
            label="Número telefónico"
            value={phone.value}
            onChange={phone.handleChange}
            type="tel"
            inputMode="numeric"
            placeholder="5512345678"
            error={phone.error}
            hint={
              phone.telefonoInternacional
                ? `Número válido: ${phone.telefonoInternacional}`
                : "Ingresa solo números."
            }
            disabled={loading || saving}
          />

          <DatePicker
            label="Fecha de nacimiento"
            value={profile.birthday}
            onChange={(value) => updateField("birthday", value)}
            hint="Este dato solo es visible para ti."
            disabled={loading || saving}
          />

          <div className="form-field" />
          <label className="form-field wide">
            <span className="field-label">Sobre mí</span>
            <textarea
              value={profile.bio}
              onChange={(event) => updateField("bio", event.target.value)}
              rows={4}
              maxLength={280}
              placeholder="Cuéntanos un poco sobre ti"
              disabled={loading || saving}
            />
            <span className="field-hint char-count">
              {profile.bio.length}/280
            </span>
          </label>
        </div>
        <div className="form-footer">
          <div className={`unsaved-status ${dirty ? "is-dirty" : ""}`}>
            <span className="status-dot" />
            {loading
              ? "Cargando información..."
              : dirty
                ? "Tienes cambios sin guardar"
                : saved
                  ? "Cambios guardados"
                  : "Todo está actualizado"}
          </div>
          <div className="form-actions">
            <button
              className="button-quiet"
              type="button"
              onClick={onCancel}
              disabled={!dirty || loading || saving}
            >
              Cancelar
            </button>
            <button
              className="button-primary"
              type="button"
              onClick={handleSave}
              disabled={!dirty || loading || saving || !phone.isValid}
            >
              <Save size={15} /> {saving ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </div>
      </div>
      {error && (
        <p className="field-hint" role="alert">
          {error}
        </p>
      )}
      <div className="privacy-note">
        <ShieldCheck size={17} />
        <span>
          <strong>Tus datos están protegidos.</strong> Nunca compartiremos tu
          información personal sin tu autorización.
        </span>
        <ArrowRight size={15} />
      </div>
      <Dialog
        open={savedMessage !== null}
        title="Información actualizada"
        message={savedMessage ?? ""}
        onClose={() => setSavedMessage(null)}
      />
    </section>
  );
}
