import { useState } from "react";
import { Check, Home, Plus, Trash2 } from "lucide-react";
import type { FormEvent } from "react";
import { Dialog } from "@/components/ui/Dialog";
import type { ClientAddressesController } from "@/features/dashboard/hooks/profiles/useClientAddresses";
import type { CreateAddressPayload } from "@/api/users";

const emptyAddress: CreateAddressPayload = {
  alias: "",
  street: "",
  exteriorNumber: "",
  interiorNumber: "",
  neighborhood: "",
  city: "",
  state: "",
  postalCode: "",
  country: "México",
};

export function Addresses({
  addresses,
  addAddress,
  removeAddress,
  loading,
  error,
}: ClientAddressesController) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(emptyAddress);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    try {
      const saved = await addAddress({
        ...form,
        alias: form.alias?.trim() || null,
        street: form.street.trim(),
        exteriorNumber: form.exteriorNumber?.trim() || null,
        interiorNumber: form.interiorNumber?.trim() || null,
        neighborhood: form.neighborhood?.trim() || null,
        city: form.city.trim(),
        state: form.state.trim(),
        postalCode: form.postalCode?.trim() || null,
        country: form.country?.trim() || "México",
      });
      if (saved) {
        setForm(emptyAddress);
        setAdding(false);
        setSavedMessage("La dirección se guardó correctamente.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="content-section">
      <div className="section-title-row">
        <div>
          <h2>Direcciones</h2>
          <p>Guarda los lugares donde sueles solicitar servicios.</p>
        </div>
        <button
          type="button"
          className="button-primary compact"
          onClick={() => setAdding((current) => !current)}
        >
          <Plus size={15} /> Agregar dirección
        </button>
      </div>
      {adding && (
        <form className="form-card form-grid" onSubmit={handleSubmit}>
          <label className="form-field">
            <span className="field-label">Alias</span>
            <input
              value={form.alias ?? ""}
              onChange={(event) =>
                setForm((current) => ({ ...current, alias: event.target.value }))
              }
              placeholder="Casa, oficina..."
            />
          </label>
          <label className="form-field">
            <span className="field-label">Calle *</span>
            <input
              required
              value={form.street}
              onChange={(event) =>
                setForm((current) => ({ ...current, street: event.target.value }))
              }
            />
          </label>
          <label className="form-field">
            <span className="field-label">Número exterior</span>
            <input
              value={form.exteriorNumber ?? ""}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  exteriorNumber: event.target.value,
                }))
              }
            />
          </label>
          <label className="form-field">
            <span className="field-label">Colonia</span>
            <input
              value={form.neighborhood ?? ""}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  neighborhood: event.target.value,
                }))
              }
            />
          </label>
          <label className="form-field">
            <span className="field-label">Ciudad *</span>
            <input
              required
              value={form.city}
              onChange={(event) =>
                setForm((current) => ({ ...current, city: event.target.value }))
              }
            />
          </label>
          <label className="form-field">
            <span className="field-label">Estado *</span>
            <input
              required
              value={form.state}
              onChange={(event) =>
                setForm((current) => ({ ...current, state: event.target.value }))
              }
            />
          </label>
          <label className="form-field">
            <span className="field-label">Código postal</span>
            <input
              value={form.postalCode ?? ""}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  postalCode: event.target.value,
                }))
              }
            />
          </label>
          <div className="form-actions">
            <button
              type="button"
              className="button-quiet"
              onClick={() => setAdding(false)}
              disabled={saving}
            >
              Cancelar
            </button>
            <button className="button-primary" type="submit" disabled={saving}>
              {saving ? "Guardando..." : "Guardar dirección"}
            </button>
          </div>
        </form>
      )}
      {loading ? (
        <p className="field-hint">Cargando direcciones...</p>
      ) : (
        <div className="address-list">
          {addresses.map((address) => (
            <article className="address-card" key={address.id}>
              <div className="address-icon">
                <Home size={18} />
              </div>
              <div className="address-details">
                <div className="address-heading">
                  <h3>{address.alias || "Dirección"}</h3>
                  {address.isDefault && (
                    <span className="default-badge">
                      <Check size={12} /> Predeterminada
                    </span>
                  )}
                </div>
                <p>
                  {[address.street, address.exteriorNumber, address.interiorNumber]
                    .filter(Boolean)
                    .join(" ")}
                </p>
                <p>
                  {[address.neighborhood, address.city, address.state]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {address.postalCode && (
                  <span className="address-zip">C.P. {address.postalCode}</span>
                )}
              </div>
              <div className="address-actions">
                <button
                  type="button"
                  aria-label={`Eliminar ${address.alias || "dirección"}`}
                  onClick={() => void removeAddress(address.id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </article>
          ))}
          {!addresses.length && (
            <p className="field-hint">Aún no tienes direcciones guardadas.</p>
          )}
        </div>
      )}
      {error && (
        <p className="field-hint" role="alert">
          {error}
        </p>
      )}
      <Dialog
        open={savedMessage !== null}
        title="Dirección guardada"
        message={savedMessage ?? ""}
        onClose={() => setSavedMessage(null)}
      />
    </section>
  );
}
