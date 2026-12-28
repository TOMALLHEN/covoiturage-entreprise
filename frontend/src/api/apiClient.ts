const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8080";

export class ApiError extends Error {
  constructor(public status: number) {
    super(`Erreur API ${status}`);
  }
}

let authorization: string | null = null;

export function setCredentials(email: string, password: string) {
  // encodage en UTF-8 pour accepter les accents
  const bytes = new TextEncoder().encode(`${email}:${password}`);
  authorization = `Basic ${btoa(String.fromCharCode(...bytes))}`;
}

export function clearCredentials() {
  authorization = null;
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(authorization ? { Authorization: authorization } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return response.status === 204 ? (undefined as T) : response.json();
}