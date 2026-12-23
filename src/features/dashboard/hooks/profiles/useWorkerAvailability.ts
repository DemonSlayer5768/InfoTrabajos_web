import { useEffect, useMemo, useState } from "react";
import { getMe } from "@/api/users";
import {
  getMyWorkerProfile,
  upsertMyWorkerProfile,
} from "@/api/workers";
import type { WorkerPortfolioImage } from "@/api/types";
import type { UpsertWorkerProfilePayload } from "@/api/workers";

type WorkerProfileForm = {
  description: string;
  experienceYears: string;
  occupation: string;
  specialty: string;
  baseRate: string;
  baseRateUnit: string;
  coverageCity: string;
  coverageRadiusKm: string;
  coverageNotes: string;
  availability: "AVAILABLE" | "BUSY" | "UNAVAILABLE";
};

type WorkerProfileField = Exclude<keyof WorkerProfileForm, "availability">;

const emptyProfile: WorkerProfileForm = {
  description: "",
  experienceYears: "",
  occupation: "",
  specialty: "",
  baseRate: "",
  baseRateUnit: "HOUR",
  coverageCity: "",
  coverageRadiusKm: "",
  coverageNotes: "",
  availability: "AVAILABLE",
};

export function useWorkerAvailability() {
  const [profile, setProfile] = useState(emptyProfile);
  const [savedProfile, setSavedProfile] = useState(emptyProfile);
  const [portfolio, setPortfolio] = useState<WorkerPortfolioImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([getMyWorkerProfile(), getMe()])
      .then(([workerProfile, me]) => {
        if (!active) return;
        const loadedProfile: WorkerProfileForm = workerProfile
          ? {
              description: workerProfile.description ?? "",
              experienceYears: String(workerProfile.experienceYears ?? ""),
              occupation: workerProfile.occupation ?? "",
              specialty: workerProfile.specialty ?? "",
              baseRate:
                workerProfile.baseRate === null
                  ? ""
                  : String(workerProfile.baseRate),
              baseRateUnit: workerProfile.baseRateUnit ?? "HOUR",
              coverageCity: workerProfile.coverageCity ?? "",
              coverageRadiusKm:
                workerProfile.coverageRadiusKm === null
                  ? ""
                  : String(workerProfile.coverageRadiusKm),
              coverageNotes: workerProfile.coverageNotes ?? "",
              availability: workerProfile.availability ?? "AVAILABLE",
            }
          : emptyProfile;
        setProfile(loadedProfile);
        setSavedProfile(loadedProfile);
        setPortfolio(me.portfolio ?? []);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "No se pudo cargar tu perfil profesional.",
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

  const dirty = useMemo(
    () => JSON.stringify(profile) !== JSON.stringify(savedProfile),
    [profile, savedProfile],
  );

  function updateField(field: WorkerProfileField, value: string) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  function toggleAvailability() {
    setProfile((current) => ({
      ...current,
      availability:
        current.availability === "AVAILABLE" ? "UNAVAILABLE" : "AVAILABLE",
    }));
  }

  async function save() {
    setSaving(true);
    setError(null);
    const payload: UpsertWorkerProfilePayload = {
      description: profile.description,
      experienceYears: profile.experienceYears
        ? Number(profile.experienceYears)
        : 0,
      occupation: profile.occupation,
      specialty: profile.specialty,
      baseRate: profile.baseRate ? Number(profile.baseRate) : undefined,
      baseRateUnit: profile.baseRateUnit,
      coverageCity: profile.coverageCity,
      coverageRadiusKm: profile.coverageRadiusKm
        ? Number(profile.coverageRadiusKm)
        : undefined,
      coverageNotes: profile.coverageNotes,
      availability: profile.availability,
    };
    try {
      const saved = await upsertMyWorkerProfile(payload);
      const nextProfile: WorkerProfileForm = {
        ...profile,
        description: saved.description ?? "",
        experienceYears: String(saved.experienceYears ?? 0),
        occupation: saved.occupation ?? "",
        specialty: saved.specialty ?? "",
        baseRate: saved.baseRate === null ? "" : String(saved.baseRate),
        baseRateUnit: saved.baseRateUnit ?? "HOUR",
        coverageCity: saved.coverageCity ?? "",
        coverageRadiusKm:
          saved.coverageRadiusKm === null
            ? ""
            : String(saved.coverageRadiusKm),
        coverageNotes: saved.coverageNotes ?? "",
        availability: saved.availability ?? "AVAILABLE",
      };
      setProfile(nextProfile);
      setSavedProfile(nextProfile);
      return true;
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "No se pudo guardar tu perfil profesional.",
      );
      return false;
    } finally {
      setSaving(false);
    }
  }

  return {
    profile,
    portfolio,
    updateField,
    available: profile.availability === "AVAILABLE",
    toggleAvailability,
    loading,
    saving,
    error,
    dirty,
    save,
  };
}

export type WorkerAvailabilityController = ReturnType<
  typeof useWorkerAvailability
>;
