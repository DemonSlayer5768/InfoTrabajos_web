const BASE_URL = "http://localhost:3000/api/";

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

  if (res.status === 401) {
    const refreshToken = localStorage.getItem("refreshToken");
    if (refreshToken) {
      const refreshRes = await fetch(`${BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      if (refreshRes.ok) {
        const data = await refreshRes.json();
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        token = data.accessToken;
        res = await rawFetch(path, options, token);
      } else {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/auth/signin";
        throw new Error("Sesión expirada");
      }
    }
  }

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      (Array.isArray(body?.message)
        ? body.message.join(", ")
        : body?.message) ?? `Error ${res.status}`;
    throw new Error(message);
  }

  return body as T;
}
