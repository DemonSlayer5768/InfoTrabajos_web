import { clearAuthTokens, saveAuthTokens } from "./session";

const BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
let refreshRequest: Promise<string | null> | null = null;

async function rawFetch(
  path: string,
  options: RequestInit,
  token: string | null,
): Promise<Response> {
  return fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  let token = localStorage.getItem("accessToken");
  let res = await rawFetch(path, options, token);

  const isAuthRequest = path.startsWith("/auth/");
  if (res.status === 401 && token && !isAuthRequest) {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) {
      expireSession();
    }

    refreshRequest ??= refreshAccessToken(refreshToken).finally(() => {
      refreshRequest = null;
    });
    try {
      token = await refreshRequest;
    } catch {
      expireSession();
    }
    if (!token) expireSession();
    res = await rawFetch(path, options, token);
    if (res.status === 401) expireSession();
  }

  const responseText = await res.text();
  let body: { message?: string | string[] } | null = null;
  if (responseText) {
    try {
      body = JSON.parse(responseText) as { message?: string | string[] };
    } catch (cause) {
      if (res.ok) {
        throw new Error("La API devolvió una respuesta no válida.", { cause });
      }
      body = { message: responseText };
    }
  }

  if (!res.ok) {
    const message =
      (Array.isArray(body?.message)
        ? body.message.join(", ")
        : body?.message) ?? `Error ${res.status}`;
    throw new Error(message);
  }

  return body as T;
}

async function refreshAccessToken(refreshToken: string): Promise<string | null> {
  const response = await fetch(`${BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) return null;

  const tokens: { accessToken: string; refreshToken: string } =
    await response.json();
  saveAuthTokens(tokens);
  return tokens.accessToken;
}

function expireSession(): never {
  clearAuthTokens();
  window.location.assign("/auth/login");
  throw new Error("Sesión expirada. Inicia sesión nuevamente.");
}
