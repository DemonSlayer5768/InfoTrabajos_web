import { apiFetch } from "./client";
import type { Me, ProfileAddress, UserPreferences } from "./types";

export type UpdateProfilePayload = {
  name?: string;
  lastName?: string;
  phone?: string | null;
  birthday?: string | null;
  bio?: string | null;
};

export function getMe() {
  return apiFetch<Me>("/users/me");
}

export function updateMyProfile(data: UpdateProfilePayload) {
  return apiFetch<Me>("/users/me", {
    method: "PATCH", // o PUT, según tu API
    body: JSON.stringify(data),
  });
}

export function updateMyPreferences(data: Partial<UserPreferences>) {
  return apiFetch<Me>("/users/me/preferences", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export type CreateAddressPayload = Omit<
  ProfileAddress,
  "id" | "isDefault"
>;

export function createMyAddress(data: CreateAddressPayload) {
  return apiFetch<ProfileAddress>("/users/me/addresses", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteMyAddress(id: string) {
  return apiFetch<{ success: boolean }>(`/users/me/addresses/${id}`, {
    method: "DELETE",
  });
}

export function changePassword(data: {
  currentPassword: string;
  newPassword: string;
}) {
  return apiFetch<{ success: boolean; message: string }>("/users/me/password", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
