import { apiFetch } from "./client";
import type { RegisterPayload, AuthResponse } from "./types";

export async function registerUser(data: RegisterPayload) {
  return apiFetch<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function loginUser(email: string, password: string) {
  return apiFetch<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

// FUTURA FUNCION PARA REFRESCAR EL TOKEN DE ACCESO

// export async function tokenRefresh(refreshToken: string) {
//   return apiFetch<AuthResponse>("/api/auth/refresh", {
//     method: "POST",
//     body: JSON.stringify({ refreshToken }),
//   });
// }
