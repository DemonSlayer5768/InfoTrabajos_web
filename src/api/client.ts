const BASE_URL = "http://localhost:3000";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const message =
      body?.message ??
      (Array.isArray(body?.message) ? body.message.join(", ") : null) ??
      `Error ${res.status}`;
    throw new Error(message);
  }

  return body as T;
}

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// export async function apiFetch<T>(
//   endpoint: string,
//   options: RequestInit = {},
// ): Promise<T> {
//   const response = await fetch(`${API_URL}${endpoint}`, {
//     headers: {
//       "Content-Type": "application/json",
//       ...options.headers,
//     },
//     ...options,
//   });

//   const data = await response.json().catch(() => ({}));

//   if (!response.ok) {
//     throw new Error(data.message || "Error en la petición");
//   }

//   return data as T;
// }
