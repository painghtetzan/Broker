const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8082/api/v1";
const TOKEN_KEY = "auth_session_token";

export const tokenStorage = {
  get: (): string | null => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

interface RequestOptions extends RequestInit {
  requiresAuth?: boolean;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { requiresAuth = true, headers, ...rest } = options;

  const finalHeaders = new Headers(headers);
  finalHeaders.set("Content-Type", "application/json");

  if (requiresAuth) {
    const token = tokenStorage.get();
    if (token) {
      finalHeaders.set("whotheheckisthisguy", token);
    }
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...rest,
    headers: finalHeaders,
  });

  if (response.status === 401) {
    tokenStorage.clear();
    // Optional: window.dispatchEvent(new Event("auth:unauthorized"));
  }

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Request failed");
    throw new ApiError(response.status, errorText || `HTTP ${response.status}`);
  }

  return response.json() as Promise<T>;
}