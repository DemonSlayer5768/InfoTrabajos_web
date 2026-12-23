import { useEffect, useState } from "react";
import {
  createMyAddress,
  deleteMyAddress,
  getMe,
} from "@/api/users";
import type { CreateAddressPayload } from "@/api/users";
import type { ProfileAddress } from "@/api/types";

export function useClientAddresses() {
  const [addresses, setAddresses] = useState<ProfileAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getMe()
      .then((me) => {
        if (active) setAddresses(me.addresses ?? []);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "No se pudieron cargar las direcciones.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function addAddress(data: CreateAddressPayload) {
    setError(null);
    try {
      const address = await createMyAddress(data);
      setAddresses((current) => [...current, address]);
      return true;
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudo guardar la dirección.",
      );
      return false;
    }
  }

  async function removeAddress(id: string) {
    setError(null);
    try {
      await deleteMyAddress(id);
      setAddresses((current) => current.filter((address) => address.id !== id));
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudo eliminar la dirección.",
      );
    }
  }

  return { addresses, addAddress, removeAddress, loading, error };
}

export type ClientAddressesController = ReturnType<typeof useClientAddresses>;
