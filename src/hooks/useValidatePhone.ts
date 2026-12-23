import { useCallback, useMemo } from "react";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";

interface ResultadoTelefono {
  valido: boolean;
  telefonoE164?: string; // +525512345678
  telefonoInternacional?: string; // +52 55 1234 5678
  pais?: CountryCode;
  error?: string;
}

export function validarTelefonoGlobal(
  telefono: string,
  paisPorDefecto?: CountryCode, // ej: "MX"
): ResultadoTelefono {
  if (!telefono || !telefono.trim()) {
    return { valido: false, error: "El teléfono es obligatorio" };
  }

  try {
    const parsed = parsePhoneNumberFromString(telefono, paisPorDefecto);

    if (!parsed) {
      return { valido: false, error: "Número de teléfono inválido" };
    }

    if (!parsed.isValid()) {
      return { valido: false, error: "Número de teléfono inválido" };
    }

    return {
      valido: true,
      telefonoE164: parsed.number, // "+525512345678"
      telefonoInternacional: parsed.formatInternational(), // "+52 55 1234 5678"
      pais: parsed.country,
    };
  } catch {
    return { valido: false, error: "Número de teléfono inválido" };
  }
}

export function usePhoneValidation(
  telefono: string,
  onChange: (telefono: string) => void,
  paisPorDefecto: CountryCode = "MX",
) {
  const soloDigitos = telefono.replace(/\D/g, "");
  const validacion = useMemo<ResultadoTelefono>(() => {
    if (!soloDigitos) {
      return { valido: true };
    }

    if (telefono.trimStart().startsWith("+")) {
      return validarTelefonoGlobal(telefono);
    }

    const nacional = validarTelefonoGlobal(soloDigitos, paisPorDefecto);
    if (nacional.valido) return nacional;

    return validarTelefonoGlobal(`+${soloDigitos}`);
  }, [soloDigitos, telefono, paisPorDefecto]);

  const handleChange = useCallback(
    (entrada: string) => {
      onChange(entrada.replace(/\D/g, ""));
    },
    [onChange],
  );

  return {
    value: soloDigitos,
    handleChange,
    isValid: validacion.valido,
    error: soloDigitos && !validacion.valido ? validacion.error : undefined,
    telefonoInternacional: validacion.telefonoInternacional,
  };
}
