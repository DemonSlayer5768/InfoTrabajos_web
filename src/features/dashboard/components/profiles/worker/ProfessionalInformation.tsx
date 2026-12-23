import { useState } from "react";
import { BriefcaseBusiness, Clock3, ImagePlus } from "lucide-react";
import { Field } from "@/components/ui/Field";
import { Dialog } from "@/components/ui/Dialog";
import type { WorkerAvailabilityController } from "@/features/dashboard/hooks/profiles/useWorkerAvailability";

export function ProfessionalInformation({
  profile,
  portfolio,
  updateField,
  available,
  toggleAvailability,
  loading,
  saving,
  error,
  dirty,
  save,
}: WorkerAvailabilityController) {
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const disabled = loading || saving;

  async function handleSave() {
    if (await save()) {
      setSavedMessage("Se guardó tu información profesional.");
    }
  }

  return (
    <section className="content-section">
      <div className="section-title-row">
        <div>
          <h2>Información profesional</h2>
          <p>Comparte tu experiencia y los servicios que ofreces.</p>
        </div>
        <span className="section-step">
          03 <span>/ 05</span>
        </span>
      </div>
      <div className="form-card">
        <div className="form-card-head">
          <div className="form-icon">
            <BriefcaseBusiness size={17} />
          </div>
          <div>
            <h3>Perfil profesional</h3>
            <p>Información visible para quienes buscan tus servicios.</p>
          </div>
        </div>
        <div className="form-grid">
          <Field
            label="Profesión u oficio"
            value={profile.occupation}
            onChange={(value) => updateField("occupation", value)}
            required
            disabled={disabled}
          />
          <Field
            label="Especialidad"
            value={profile.specialty}
            onChange={(value) => updateField("specialty", value)}
            disabled={disabled}
          />
          <Field
            label="Años de experiencia"
            value={profile.experienceYears}
            onChange={(value) => updateField("experienceYears", value)}
            type="number"
            disabled={disabled}
          />
          <Field
            label="Tarifa base"
            value={profile.baseRate}
            onChange={(value) => updateField("baseRate", value)}
            type="number"
            hint="Opcional · puedes acordar el precio por proyecto."
            disabled={disabled}
          />
          <Field
            label="Unidad de tarifa"
            value={profile.baseRateUnit}
            onChange={(value) => updateField("baseRateUnit", value)}
            placeholder="HOUR, DAY, PROJECT..."
            disabled={disabled}
          />
          <Field
            label="Ciudad de cobertura"
            value={profile.coverageCity}
            onChange={(value) => updateField("coverageCity", value)}
            disabled={disabled}
          />
          <Field
            label="Radio de cobertura (km)"
            value={profile.coverageRadiusKm}
            onChange={(value) => updateField("coverageRadiusKm", value)}
            type="number"
            disabled={disabled}
          />
          <Field
            label="Notas de cobertura"
            value={profile.coverageNotes}
            onChange={(value) => updateField("coverageNotes", value)}
            disabled={disabled}
          />
          <Field
            label="Descripción profesional"
            value={profile.description}
            onChange={(value) => updateField("description", value)}
            wide
            disabled={disabled}
          />
        </div>
        <div className="availability-row">
          <div className="availability-icon">
            <Clock3 size={17} />
          </div>
          <div>
            <strong>Disponibilidad laboral</strong>
            <span>Permite que te encuentren para nuevos proyectos.</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={available}
            aria-label="Disponibilidad laboral"
            className={`switch ${available ? "on" : ""}`}
            onClick={toggleAvailability}
            disabled={disabled}
          >
            <span />
          </button>
        </div>
        <div className="form-footer">
          <span className="field-hint" role={error ? "alert" : undefined}>
            {error ??
              (loading
                ? "Cargando perfil profesional..."
                : dirty
                  ? "Tienes cambios sin guardar."
                  : "Perfil profesional actualizado.")}
          </span>
          <button
            className="button-primary"
            type="button"
            onClick={handleSave}
            disabled={!dirty || disabled}
          >
            {saving ? "Guardando..." : "Guardar perfil"}
          </button>
        </div>
      </div>
      <div className="form-card portfolio-card">
        <div className="portfolio-head">
          <div>
            <h3>Portafolio</h3>
            <p>Muestra algunos de tus trabajos realizados.</p>
          </div>
        </div>
        {portfolio.length ? (
          <div className="portfolio-grid">
            {portfolio.map((item) => (
              <figure key={item.id} className="portfolio-item">
                <img src={item.imageUrl} alt={item.caption || "Trabajo realizado"} />
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <div className="portfolio-empty">
            <div className="empty-art">
              <ImagePlus size={21} />
            </div>
            <strong>Aún no hay imágenes en tu portafolio</strong>
            <p>Cuando agregues trabajos, aparecerán aquí.</p>
          </div>
        )}
      </div>
      <Dialog
        open={savedMessage !== null}
        title="Perfil profesional actualizado"
        message={savedMessage ?? ""}
        onClose={() => setSavedMessage(null)}
      />
    </section>
  );
}
