import { apiFetch } from "./client";

export type WorkerProfile = {
  id: string;
  userId: string;
  description: string | null;
  experienceYears: number;
  occupation: string | null;
  specialty: string | null;
  baseRate: number | null;
  baseRateUnit: string | null;
  coverageCity: string | null;
  coverageRadiusKm: number | null;
  coverageNotes: string | null;
  availability: "AVAILABLE" | "BUSY" | "UNAVAILABLE" | null;
  averageRating: number;
  totalReviews: number;
  verified: boolean;
};

export type UpsertWorkerProfilePayload = {
  description?: string;
  experienceYears?: number;
  occupation?: string;
  specialty?: string;
  baseRate?: number;
  baseRateUnit?: string;
  coverageCity?: string;
  coverageRadiusKm?: number;
  coverageNotes?: string;
  availability?: "AVAILABLE" | "BUSY" | "UNAVAILABLE";
};

export function getMyWorkerProfile() {
  return apiFetch<WorkerProfile | null>("/workers/me/profile");
}

export function upsertMyWorkerProfile(data: UpsertWorkerProfilePayload) {
  return apiFetch<WorkerProfile>("/workers/me/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
