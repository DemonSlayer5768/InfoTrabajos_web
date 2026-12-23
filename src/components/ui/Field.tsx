export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  wide = false,
  hint,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  wide?: boolean;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <label className={`form-field ${wide ? "wide" : ""}`}>
      <span className="field-label">
        {label}
        {required && <span className="required"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        readOnly={!onChange}
        disabled={disabled}
        placeholder={placeholder}
        required={required}
      />
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}
