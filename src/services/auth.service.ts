import { apiRequest, tokenStorage } from "./api.client";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "../Types/api.types";

export const authService = {
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const data = await apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
      requiresAuth: false,
    });
    tokenStorage.set(data.token);
    return data;
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const data = await apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
      requiresAuth: false,
    });
    tokenStorage.set(data.token);
    return data;
  },

  logout(): void {
    tokenStorage.clear();
  },

  isAuthenticated(): boolean {
    return Boolean(tokenStorage.get());
  },
};