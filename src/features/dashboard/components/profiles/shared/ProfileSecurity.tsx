import { Eye, EyeOff, KeyRound, Save, ShieldCheck } from "lucide-react";
import { Field } from "@/components/ui/Field";
import type { ProfileSecurityController } from "@/features/dashboard/hooks/profiles/useProfileSecurity";

export function Security({
  showCurrentPassword,
  toggleCurrentPassword,
  passwords,
  updatePassword,
}: ProfileSecurityController) {
  return (
    <section className="content-section">
      <div className="section-title-row">
        <div>
          <h2>Seguridad</h2>
          <p>Protege tu cuenta y administra cómo accedes a ella.</p>
        </div>
        <span className="section-step">
          04 <span>/ 05</span>
        </span>
      </div>
      <div className="form-card">
        <div className="form-card-head">
          <div className="form-icon">
            <KeyRound size={17} />
          </div>
          <div>
            <h3>Cambiar contraseña</h3>
            <p>Usa una contraseña segura que no utilices en otros sitios.</p>
          </div>
        </div>
        <div className="password-grid">
          <label className="form-field">
            <span className="field-label">
              Contraseña actual <span className="required">*</span>
            </span>
            <div className="password-wrap">
              <input
                type={showCurrentPassword ? "text" : "password"}
                placeholder="Ingresa tu contraseña actual"
                value={passwords.current}
                onChange={(event) =>
                  updatePassword("current", event.target.value)
                }
              />
              <button
                type="button"
                onClick={toggleCurrentPassword}
                aria-label={
                  showCurrentPassword
                    ? "Ocultar contraseña"
                    : "Mostrar contraseña"
                }
              >
                {showCurrentPassword ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>
          </label>
          <Field
            label="Nueva contraseña"
            value={passwords.new}
            onChange={(value) => updatePassword("new", value)}
            placeholder="Mínimo 8 caracteres"
            type="password"
            required
          />
          <div className="password-strength">
            <div className="strength-label">
              <span>Fortaleza de contraseña</span>
              <span>—</span>
            </div>
            <div className="strength-bars">
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="field-hint">
              La fortaleza aparecerá al escribir.
            </span>
          </div>
          <Field
            label="Confirmar nueva contraseña"
            value={passwords.confirmation}
            onChange={(value) => updatePassword("confirmation", value)}
            placeholder="Repite la nueva contraseña"
            type="password"
            required
          />
        </div>
        <div className="form-footer">
          <span className="field-hint">
            Las sesiones activas se mostrarán cuando estén disponibles.
          </span>
          <button className="button-primary" type="button">
            <Save size={15} /> Actualizar contraseña
          </button>
        </div>
      </div>
      <div className="session-row">
        <div className="form-icon">
          <ShieldCheck size={17} />
        </div>
        <div>
          <strong>Sesiones activas</strong>
          <span>
            La administración de sesiones estará disponible próximamente.
          </span>
        </div>
        <span className="coming-soon">PRÓXIMAMENTE</span>
      </div>
    </section>
  );
}
